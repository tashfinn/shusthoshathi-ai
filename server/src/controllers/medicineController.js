import mongoose from 'mongoose';
import Medicine from '../models/Medicine.js';
import MedicineReminder from '../models/MedicineReminder.js';
import { mockStore } from '../utils/mockStore.js';
import { memberBelongsToUser, pickFields, todayInDhaka } from '../utils/ownership.js';

const MEDICINE_FIELDS = ['name','genericName','dosage','frequency','timing','reminderTimes','startDate','endDate','instructions','status','prescribingDoctor','familyMemberId'];

// @desc    Get user's medicines (optionally filtered by family member)
// @route   GET /api/medicines
// @access  Private
export const getMedicines = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { memberId, status } = req.query;

    if (mongoose.connection.readyState === 1) {
      const query = { userId };
      if (memberId) query.familyMemberId = memberId;
      if (status) query.status = status;

      const medicines = await Medicine.find(query)
        .populate('familyMemberId', 'name relationship')
        .sort({ createdAt: -1 });

      return res.json({
        success: true,
        count: medicines.length,
        medicines,
      });
    } else {
      let filtered = mockStore.medicines.filter(
        (m) => m.userId === userId || m.userId === userId.toString()
      );
      if (memberId) {
        filtered = filtered.filter((m) => m.familyMemberId === memberId);
      }
      if (status) {
        filtered = filtered.filter((m) => m.status === status);
      }

      // Populate member name
      const populated = filtered.map((med) => {
        const member = mockStore.familyMembers.find((fm) => fm._id === med.familyMemberId);
        return {
          ...med,
          familyMemberId: member
            ? { _id: member._id, name: member.name, relationship: member.relationship }
            : null,
        };
      });

      return res.json({
        success: true,
        count: populated.length,
        medicines: populated,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new medicine
// @route   POST /api/medicines
// @access  Private
export const addMedicine = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const {
      name,
      genericName,
      dosage,
      frequency,
      timing,
      reminderTimes,
      startDate,
      endDate,
      instructions,
      familyMemberId,
      prescribingDoctor,
    } = req.body;

    if (!name || !dosage || !frequency || !familyMemberId) {
      return res.status(400).json({
        success: false,
        message: 'Medicine name, dosage, frequency, and family member are required.',
      });
    }

    if (!(await memberBelongsToUser(familyMemberId, userId))) {
      return res.status(403).json({
        success: false,
        message: 'This family member is not in your family account.',
      });
    }

    const times = Array.isArray(reminderTimes) && reminderTimes.length > 0
      ? reminderTimes
      : ['09:00', '21:00'];

    if (mongoose.connection.readyState === 1) {
      const medicine = await Medicine.create({
        userId,
        familyMemberId,
        name,
        genericName: genericName || '',
        dosage,
        frequency,
        timing: timing || 'after_meal',
        reminderTimes: times,
        startDate: startDate ? new Date(startDate) : new Date(),
        endDate: endDate ? new Date(endDate) : undefined,
        instructions: instructions || '',
        prescribingDoctor: prescribingDoctor || '',
        status: 'active',
      });

      await medicine.populate('familyMemberId', 'name relationship');

      return res.status(201).json({
        success: true,
        message: 'Medicine added successfully.',
        medicine,
      });
    } else {
      const newMed = {
        _id: `med-${Date.now()}`,
        userId,
        familyMemberId,
        name,
        genericName: genericName || '',
        dosage,
        frequency,
        timing: timing || 'after_meal',
        reminderTimes: times,
        startDate: startDate ? new Date(startDate) : new Date(),
        endDate: endDate ? new Date(endDate) : undefined,
        instructions: instructions || '',
        prescribingDoctor: prescribingDoctor || '',
        status: 'active',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockStore.medicines.push(newMed);

      const member = mockStore.familyMembers.find((fm) => fm._id === familyMemberId);

      return res.status(201).json({
        success: true,
        message: 'Medicine added successfully.',
        medicine: {
          ...newMed,
          familyMemberId: member
            ? { _id: member._id, name: member.name, relationship: member.relationship }
            : null,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update a medicine
// @route   PUT /api/medicines/:id
// @access  Private
export const updateMedicine = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;
    const updates = pickFields(req.body, MEDICINE_FIELDS);

    if (updates.familyMemberId && !(await memberBelongsToUser(updates.familyMemberId, userId))) {
      return res.status(403).json({
        success: false,
        message: 'This family member is not in your family account.',
      });
    }

    if (mongoose.connection.readyState === 1) {
      const medicine = await Medicine.findOne({ _id: id, userId });
      if (!medicine) {
        return res.status(404).json({
          success: false,
          message: 'Medicine not found or not authorized.',
        });
      }

      Object.assign(medicine, updates);
      await medicine.save();
      await medicine.populate('familyMemberId', 'name relationship');

      return res.json({
        success: true,
        message: 'Medicine updated successfully.',
        medicine,
      });
    } else {
      const med = mockStore.medicines.find(
        (m) => m._id === id && (m.userId === userId || m.userId === userId.toString())
      );
      if (!med) {
        return res.status(404).json({
          success: false,
          message: 'Medicine not found or not authorized.',
        });
      }

      Object.assign(med, updates, { updatedAt: new Date() });
      const member = mockStore.familyMembers.find((fm) => fm._id === med.familyMemberId);

      return res.json({
        success: true,
        message: 'Medicine updated successfully.',
        medicine: {
          ...med,
          familyMemberId: member
            ? { _id: member._id, name: member.name, relationship: member.relationship }
            : null,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a medicine
// @route   DELETE /api/medicines/:id
// @access  Private
export const deleteMedicine = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      const medicine = await Medicine.findOne({ _id: id, userId });
      if (!medicine) {
        return res.status(404).json({ success: false, message: 'Medicine not found.' });
      }

      await Medicine.deleteOne({ _id: id });
      await MedicineReminder.deleteMany({ medicineId: id });

      return res.json({
        success: true,
        message: 'Medicine deleted successfully.',
      });
    } else {
      const index = mockStore.medicines.findIndex(
        (m) => m._id === id && (m.userId === userId || m.userId === userId.toString())
      );
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Medicine not found.' });
      }

      mockStore.medicines.splice(index, 1);
      return res.json({
        success: true,
        message: 'Medicine deleted successfully.',
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Log medicine adherence (Taken / Missed)
// @route   POST /api/medicines/:id/adherence
// @access  Private
export const logAdherence = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;
    const { status, scheduledTime, notes, slotTime } = req.body; // status: 'taken' | 'missed'
    // slotKey identifies one scheduled dose (medicine + HH:mm + Dhaka date) so the schedule can show it later
    const slotKey = slotTime ? `${id}-${slotTime}-${todayInDhaka()}` : '';

    if (!['taken', 'missed', 'scheduled'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Status must be taken, missed, or scheduled.',
      });
    }

    if (mongoose.connection.readyState === 1) {
      const medicine = await Medicine.findOne({ _id: id, userId });
      if (!medicine) {
        return res.status(404).json({ success: false, message: 'Medicine not found.' });
      }

      if (slotKey) {
        await MedicineReminder.deleteMany({ userId, slotKey });
      }
      const reminder = await MedicineReminder.create({
        medicineId: id,
        familyMemberId: medicine.familyMemberId,
        userId,
        scheduledTime: scheduledTime ? new Date(scheduledTime) : new Date(),
        status,
        takenAt: status === 'taken' ? new Date() : undefined,
        notes: notes || '',
        slotKey,
      });

      return res.json({
        success: true,
        message: `Marked dose as ${status}.`,
        reminder,
      });
    } else {
      const medicine = mockStore.medicines.find(
        (m) => m._id === id && (m.userId === userId || m.userId === userId.toString())
      );
      if (!medicine) {
        return res.status(404).json({ success: false, message: 'Medicine not found.' });
      }

      const reminder = {
        _id: `rem-${Date.now()}`,
        medicineId: id,
        familyMemberId: medicine.familyMemberId,
        userId,
        scheduledTime: scheduledTime ? new Date(scheduledTime) : new Date(),
        status,
        takenAt: status === 'taken' ? new Date() : undefined,
        notes: notes || '',
        slotKey,
        createdAt: new Date(),
      };

      // Replace an earlier mark for the same dose (e.g. missed -> taken)
      if (slotKey) {
        mockStore.medicineReminders = mockStore.medicineReminders.filter((r) => r.slotKey !== slotKey);
      }
      mockStore.medicineReminders.push(reminder);

      return res.json({
        success: true,
        message: `Marked dose as ${status}.`,
        reminder,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get daily medicine schedule for all active medications
// @route   GET /api/medicines/schedule/daily
// @access  Private
export const getDailySchedule = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { memberId } = req.query;

    let activeMeds = [];

    if (mongoose.connection.readyState === 1) {
      const query = { userId, status: 'active' };
      if (memberId) query.familyMemberId = memberId;
      activeMeds = await Medicine.find(query).populate('familyMemberId', 'name relationship');
    } else {
      let filtered = mockStore.medicines.filter(
        (m) =>
          (m.userId === userId || m.userId === userId.toString()) && m.status === 'active'
      );
      if (memberId) filtered = filtered.filter((m) => m.familyMemberId === memberId);

      activeMeds = filtered.map((m) => {
        const member = mockStore.familyMembers.find((fm) => fm._id === m.familyMemberId);
        return {
          ...m,
          familyMemberId: member
            ? { _id: member._id, name: member.name, relationship: member.relationship }
            : null,
        };
      });
    }

    // Generate schedule slots for today (Bangladesh date) and merge in doses already marked
    const schedule = [];
    const todayStr = todayInDhaka();
    let logged = [];
    if (mongoose.connection.readyState === 1) {
      logged = await MedicineReminder.find({ userId, slotKey: { $regex: `-${todayStr}$` } });
    } else {
      logged = mockStore.medicineReminders.filter(
        (r) => (r.userId === userId || r.userId === String(userId)) && r.slotKey && r.slotKey.endsWith(`-${todayStr}`)
      );
    }
    const statusByKey = new Map(logged.map((r) => [r.slotKey, r.status]));

    for (const med of activeMeds) {
      const times = med.reminderTimes || ['08:00', '20:00'];
      for (const timeStr of times) {
        schedule.push({
          id: `${med._id}-${timeStr}`,
          medicineId: med._id,
          medicineName: med.name,
          dosage: med.dosage,
          timing: med.timing,
          scheduledTime: timeStr,
          dateTime: `${todayStr}T${timeStr}:00`,
          familyMember: med.familyMemberId,
          instructions: med.instructions,
          status: statusByKey.get(`${med._id}-${timeStr}-${todayStr}`) || 'pending',
        });
      }
    }

    // Sort by scheduled time
    schedule.sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime));

    return res.json({
      success: true,
      count: schedule.length,
      schedule,
    });
  } catch (error) {
    next(error);
  }
};

