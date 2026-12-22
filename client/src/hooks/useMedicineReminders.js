import { useEffect, useRef, useState } from 'react';
import { api } from '../services/api';

// Fires medicine reminders while the app is open in a browser tab.
// Every 30 s it checks today's schedule; a dose that is due (scheduled time reached within the
// last 10 minutes) and still pending triggers a browser notification (if permitted) and an
// in-app banner. Each dose fires once per day (remembered in localStorage).
// Limitation: nothing fires when every tab is closed; background push and SMS are proposed work.
const FIRED_KEY = 'shustho_fired_reminders';
const WINDOW_MIN = 10;

const readSettings = () => {
  try {
    const saved = JSON.parse(localStorage.getItem('shustho_notifications') || '{}');
    return { medicineReminders: saved.medicineReminders !== false };
  } catch {
    return { medicineReminders: true };
  }
};

const minutesNow = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
};

const toMinutes = (hhmm) => {
  const [h, m] = String(hhmm).split(':').map(Number);
  return h * 60 + m;
};

export const useMedicineReminders = (enabled, language) => {
  const [due, setDue] = useState([]);
  const scheduleRef = useRef({ fetchedAt: 0, slots: [] });

  useEffect(() => {
    if (!enabled) return undefined;

    const tick = async () => {
      if (!readSettings().medicineReminders) return;
      const now = Date.now();
      if (now - scheduleRef.current.fetchedAt > 2 * 60 * 1000) {
        try {
          const res = await api.medicines.getDailySchedule();
          scheduleRef.current = { fetchedAt: now, slots: res.schedule || [] };
        } catch {
          return;
        }
      }
      const today = new Date().toDateString();
      let fired = {};
      try {
        fired = JSON.parse(localStorage.getItem(FIRED_KEY) || '{}');
      } catch { /* ignore */ }
      if (fired.day !== today) fired = { day: today, keys: [] };

      const nowMin = minutesNow();
      const newlyDue = scheduleRef.current.slots.filter((s) => {
        const diff = nowMin - toMinutes(s.scheduledTime);
        return s.status === 'pending' && diff >= 0 && diff <= WINDOW_MIN && !fired.keys.includes(s.id);
      });

      if (newlyDue.length === 0) return;
      newlyDue.forEach((s) => {
        fired.keys.push(s.id);
        const who = s.familyMember?.name ? ` (${s.familyMember.name})` : '';
        const title = language === 'bn' ? 'ওষুধের সময় হয়েছে' : 'Medicine reminder';
        const body = `${s.scheduledTime} · ${s.medicineName} ${s.dosage}${who}`;
        if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
          try {
            new Notification(title, { body, tag: s.id });
          } catch { /* some mobile browsers only allow notifications from a service worker */ }
        }
      });
      localStorage.setItem(FIRED_KEY, JSON.stringify(fired));
      setDue((prev) => [...prev, ...newlyDue]);
    };

    tick();
    const id = setInterval(tick, 30 * 1000);
    return () => clearInterval(id);
  }, [enabled, language]);

  const dismiss = (slotId) => setDue((prev) => prev.filter((s) => s.id !== slotId));
  return { due, dismiss };
};
