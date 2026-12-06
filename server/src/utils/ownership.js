import mongoose from 'mongoose';
import FamilyMember from '../models/FamilyMember.js';
import { mockStore } from './mockStore.js';

// Returns true only if the family member belongs to the signed-in caregiver.
export const memberBelongsToUser = async (memberId, userId) => {
  if (!memberId) return false;
  if (mongoose.connection.readyState === 1) {
    if (!mongoose.isValidObjectId(memberId)) return false;
    const member = await FamilyMember.findOne({ _id: memberId, userId });
    return Boolean(member);
  }
  return mockStore.familyMembers.some(
    (m) => m._id === memberId && (m.userId === userId || m.userId === String(userId))
  );
};

// Copies only the listed fields from a request body (blocks mass assignment of userId, _id, etc.).
export const pickFields = (body = {}, allowed = []) =>
  Object.fromEntries(Object.entries(body).filter(([k]) => allowed.includes(k)));

// Today's date (YYYY-MM-DD) in Bangladesh time, so schedules roll over at local midnight.
export const todayInDhaka = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dhaka' }).format(new Date());
