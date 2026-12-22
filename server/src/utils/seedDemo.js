// Seeds the public demo account into MongoDB the first time the app connects to a
// real database, so demo@shusthoshathi.ai / DemoUser123! works in both modes.
import mongoose from 'mongoose';
import { mockStore } from './mockStore.js';
import User from '../models/User.js';
import Family from '../models/Family.js';
import FamilyMember from '../models/FamilyMember.js';
import Medicine from '../models/Medicine.js';
import Appointment from '../models/Appointment.js';
import EmergencyContact from '../models/EmergencyContact.js';

const DEMO_EMAIL = 'demo@shusthoshathi.ai';

export const seedDemoData = async () => {
  const existing = await User.findOne({ email: DEMO_EMAIL });
  if (existing) {
    // Keep the demo account's display name current in an already-seeded database
    const NAME = 'Miftahul Islam Tashfin';
    if (existing.name !== NAME) {
      await User.updateOne({ _id: existing._id }, { $set: { name: NAME } });
      await FamilyMember.updateMany({ userId: existing._id, name: /^Miftahul Islam( \(Self\))?$/ }, [
        { $set: { name: { $cond: [{ $regexMatch: { input: '$name', regex: /Self/ } }, `${NAME} (Self)`, NAME] } } },
      ]);
    }
    return false;
  }

  // Build a fresh copy of the demo data from the in-memory store definition
  const src = { users: [], families: [], familyMembers: [], medicines: [], medicineReminders: [],
    appointments: [], emergencyContacts: [], chatConversations: [] };
  await mockStore.constructor.prototype.initDefaultDemoData.call(src);

  const ids = new Map();
  const oid = (key) => {
    if (!ids.has(key)) ids.set(key, new mongoose.Types.ObjectId());
    return ids.get(key);
  };
  const strip = ({ _id, createdAt, updatedAt, ...rest }) => rest;

  const u = src.users[0];
  const user = new User({ ...strip(u), _id: oid(u._id), password: 'DemoUser123!', familyId: oid(u.familyId) });
  await user.save(); // pre-save hook hashes the password

  for (const f of src.families) {
    await Family.create({ ...strip(f), _id: oid(f._id), primaryUserId: oid(f.primaryUserId), members: f.members.map(oid) });
  }
  for (const m of src.familyMembers) {
    await FamilyMember.create({ ...strip(m), _id: oid(m._id), familyId: oid(m.familyId), userId: oid(m.userId) });
  }
  for (const m of src.medicines) {
    await Medicine.create({ ...strip(m), _id: oid(m._id), userId: oid(m.userId), familyMemberId: oid(m.familyMemberId) });
  }
  for (const a of src.appointments) {
    await Appointment.create({ ...strip(a), _id: oid(a._id), userId: oid(a.userId), familyMemberId: oid(a.familyMemberId) });
  }
  for (const c of src.emergencyContacts) {
    await EmergencyContact.create({ ...strip(c), _id: oid(c._id), userId: oid(c.userId) });
  }
  console.log('[Database] Demo account seeded into MongoDB.');
  return true;
};
