import mongoose from 'mongoose';

const medicineReminderSchema = new mongoose.Schema(
  {
    medicineId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Medicine',
      required: true,
    },
    familyMemberId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'FamilyMember',
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    scheduledTime: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ['scheduled', 'taken', 'missed', 'snoozed'],
      default: 'scheduled',
    },
    takenAt: {
      type: Date,
    },
    notes: {
      type: String,
      trim: true,
      default: '',
    },
    slotKey: {
      type: String, // `${medicineId}-${HH:mm}-${YYYY-MM-DD}` for one scheduled dose
      index: true,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const MedicineReminder = mongoose.model('MedicineReminder', medicineReminderSchema);
export default MedicineReminder;

