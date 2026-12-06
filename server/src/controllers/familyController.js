import mongoose from 'mongoose';
import Family from '../models/Family.js';
import FamilyMember from '../models/FamilyMember.js';
import Medicine from '../models/Medicine.js';
import Appointment from '../models/Appointment.js';
import { mockStore } from '../utils/mockStore.js';
import { pickFields } from '../utils/ownership.js';

// @desc    Get user's family group and members
// @route   GET /api/family
// @access  Private
export const getFamily = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;

    if (mongoose.connection.readyState === 1) {
      let family = await Family.findOne({ primaryUserId: userId }).populate('members');

      // If user has no family group yet, create one
      if (!family) {
        family = await Family.create({
          name: `${req.user.name}'s Family`,
          primaryUserId: userId,
          inviteCode: `SHUSTHO-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
        });

        const primaryMember = await FamilyMember.create({
          familyId: family._id,
          userId,
          name: `${req.user.name} (Self)`,
          relationship: 'Self',
          isPrimary: true,
        });

        family.members = [primaryMember._id];
        await family.save();
        await family.populate('members');
      }

      return res.json({
        success: true,
        family,
      });
    } else {
      // In-memory fallback
      let family = mockStore.families.find(
        (f) => f.primaryUserId === userId || f.primaryUserId === userId.toString()
      );

      if (!family) {
        const familyId = `family-${Date.now()}`;
        const memberId = `member-${Date.now()}`;

        family = {
          _id: familyId,
          name: `${req.user.name}'s Family`,
          primaryUserId: userId,
          members: [memberId],
          inviteCode: `SHUSTHO-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        mockStore.families.push(family);

        mockStore.familyMembers.push({
          _id: memberId,
          familyId,
          userId,
          name: `${req.user.name} (Self)`,
          relationship: 'Self',
          isPrimary: true,
          allergies: [],
          chronicConditions: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }

      const populatedMembers = mockStore.familyMembers.filter(
        (m) => m.familyId === family._id || m.userId === userId
      );

      return res.json({
        success: true,
        family: {
          ...family,
          members: populatedMembers,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new family member
// @route   POST /api/family/members
// @access  Private
export const addFamilyMember = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const {
      name,
      relationship,
      age,
      gender,
      bloodGroup,
      allergies,
      chronicConditions,
      emergencyNotes,
    } = req.body;

    if (!name || !relationship) {
      return res.status(400).json({
        success: false,
        message: 'Member name and relationship are required.',
      });
    }

    if (mongoose.connection.readyState === 1) {
      let family = await Family.findOne({ primaryUserId: userId });
      if (!family) {
        family = await Family.create({
          name: `${req.user.name}'s Family`,
          primaryUserId: userId,
        });
      }

      const member = await FamilyMember.create({
        familyId: family._id,
        userId,
        name,
        relationship,
        age: age ? Number(age) : undefined,
        gender: gender || 'other',
        bloodGroup: bloodGroup || 'Unknown',
        allergies: Array.isArray(allergies) ? allergies : allergies ? [allergies] : [],
        chronicConditions: Array.isArray(chronicConditions)
          ? chronicConditions
          : chronicConditions
          ? [chronicConditions]
          : [],
        emergencyNotes: emergencyNotes || '',
        isPrimary: false,
      });

      family.members.push(member._id);
      await family.save();

      return res.status(201).json({
        success: true,
        message: 'Family member added successfully.',
        member,
      });
    } else {
      let family = mockStore.families.find(
        (f) => f.primaryUserId === userId || f.primaryUserId === userId.toString()
      );
      if (!family) {
        const familyId = `family-${Date.now()}`;
        family = {
          _id: familyId,
          name: `${req.user.name}'s Family`,
          primaryUserId: userId,
          members: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        mockStore.families.push(family);
      }

      const newMember = {
        _id: `member-${Date.now()}`,
        familyId: family._id,
        userId,
        name,
        relationship,
        age: age ? Number(age) : undefined,
        gender: gender || 'other',
        bloodGroup: bloodGroup || 'Unknown',
        allergies: Array.isArray(allergies) ? allergies : allergies ? [allergies] : [],
        chronicConditions: Array.isArray(chronicConditions)
          ? chronicConditions
          : chronicConditions
          ? [chronicConditions]
          : [],
        emergencyNotes: emergencyNotes || '',
        isPrimary: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockStore.familyMembers.push(newMember);
      family.members.push(newMember._id);

      return res.status(201).json({
        success: true,
        message: 'Family member added successfully.',
        member: newMember,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update a family member
// @route   PUT /api/family/members/:id
// @access  Private
export const updateFamilyMember = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;
    const updates = pickFields(req.body, ['name','relationship','age','gender','bloodGroup','allergies','chronicConditions','emergencyNotes']);

    if (mongoose.connection.readyState === 1) {
      const member = await FamilyMember.findOne({ _id: id, userId });
      if (!member) {
        return res.status(404).json({
          success: false,
          message: 'Family member not found or you are not authorized to edit this profile.',
        });
      }

      Object.assign(member, updates);
      await member.save();

      return res.json({
        success: true,
        message: 'Family member updated successfully.',
        member,
      });
    } else {
      const member = mockStore.familyMembers.find(
        (m) => m._id === id && (m.userId === userId || m.userId === userId.toString())
      );
      if (!member) {
        return res.status(404).json({
          success: false,
          message: 'Family member not found or not authorized.',
        });
      }

      Object.assign(member, updates, { updatedAt: new Date() });

      return res.json({
        success: true,
        message: 'Family member updated successfully.',
        member,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a family member
// @route   DELETE /api/family/members/:id
// @access  Private
export const deleteFamilyMember = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      const member = await FamilyMember.findOne({ _id: id, userId });
      if (!member) {
        return res.status(404).json({
          success: false,
          message: 'Family member not found.',
        });
      }

      if (member.isPrimary) {
        return res.status(400).json({
          success: false,
          message: 'Cannot delete the primary self profile.',
        });
      }

      await FamilyMember.deleteOne({ _id: id });
      await Family.updateOne({ primaryUserId: userId }, { $pull: { members: id } });

      return res.json({
        success: true,
        message: 'Family member removed successfully.',
      });
    } else {
      const index = mockStore.familyMembers.findIndex(
        (m) => m._id === id && (m.userId === userId || m.userId === userId.toString())
      );
      if (index === -1) {
        return res.status(404).json({
          success: false,
          message: 'Family member not found.',
        });
      }

      if (mockStore.familyMembers[index].isPrimary) {
        return res.status(400).json({
          success: false,
          message: 'Cannot delete the primary self profile.',
        });
      }

      mockStore.familyMembers.splice(index, 1);
      return res.json({
        success: true,
        message: 'Family member removed successfully.',
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get complete healthcare record for a specific family member
// @route   GET /api/family/members/:id/overview
// @access  Private
export const getMemberOverview = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      const member = await FamilyMember.findOne({ _id: id, userId });
      if (!member) {
        return res.status(404).json({ success: false, message: 'Member not found.' });
      }

      const medicines = await Medicine.find({ familyMemberId: id, userId });
      const appointments = await Appointment.find({ familyMemberId: id, userId }).sort({
        appointmentDate: 1,
      });

      return res.json({
        success: true,
        member,
        medicines,
        appointments,
      });
    } else {
      const member = mockStore.familyMembers.find(
        (m) => m._id === id && (m.userId === userId || m.userId === userId.toString())
      );
      if (!member) {
        return res.status(404).json({ success: false, message: 'Member not found.' });
      }

      const medicines = mockStore.medicines.filter((med) => med.familyMemberId === id);
      const appointments = mockStore.appointments.filter((app) => app.familyMemberId === id);

      return res.json({
        success: true,
        member,
        medicines,
        appointments,
      });
    }
  } catch (error) {
    next(error);
  }
};

