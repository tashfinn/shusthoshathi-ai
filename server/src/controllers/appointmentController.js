import mongoose from 'mongoose';
import Appointment from '../models/Appointment.js';
import { mockStore } from '../utils/mockStore.js';
import { memberBelongsToUser, pickFields } from '../utils/ownership.js';

const APPOINTMENT_FIELDS = ['familyMemberId','doctorName','specialization','hospitalOrClinic','contactNumber','appointmentDate','appointmentTime','status','reasonForVisit','preparationNotes','consultationFee','followUpDate'];

// @desc    Get all appointments (with optional filters: upcoming, past, status, memberId)
// @route   GET /api/appointments
// @access  Private
export const getAppointments = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { filter, status, memberId } = req.query; // filter: 'upcoming' | 'past'

    const now = new Date();

    if (mongoose.connection.readyState === 1) {
      const query = { userId };
      if (memberId) query.familyMemberId = memberId;
      if (status) query.status = status;

      if (filter === 'upcoming') {
        query.appointmentDate = { $gte: now };
      } else if (filter === 'past') {
        query.appointmentDate = { $lt: now };
      }

      const appointments = await Appointment.find(query)
        .populate('familyMemberId', 'name relationship')
        .sort({ appointmentDate: filter === 'past' ? -1 : 1 });

      return res.json({
        success: true,
        count: appointments.length,
        appointments,
      });
    } else {
      let filtered = mockStore.appointments.filter(
        (a) => a.userId === userId || a.userId === userId.toString()
      );

      if (memberId) {
        filtered = filtered.filter((a) => a.familyMemberId === memberId);
      }
      if (status) {
        filtered = filtered.filter((a) => a.status === status);
      }
      if (filter === 'upcoming') {
        filtered = filtered.filter((a) => new Date(a.appointmentDate) >= now);
      } else if (filter === 'past') {
        filtered = filtered.filter((a) => new Date(a.appointmentDate) < now);
      }

      filtered.sort((a, b) => {
        const diff = new Date(a.appointmentDate) - new Date(b.appointmentDate);
        return filter === 'past' ? -diff : diff;
      });

      const populated = filtered.map((app) => {
        const member = mockStore.familyMembers.find((fm) => fm._id === app.familyMemberId);
        return {
          ...app,
          familyMemberId: member
            ? { _id: member._id, name: member.name, relationship: member.relationship }
            : null,
        };
      });

      return res.json({
        success: true,
        count: populated.length,
        appointments: populated,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new doctor appointment
// @route   POST /api/appointments
// @access  Private
export const addAppointment = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const {
      familyMemberId,
      doctorName,
      specialization,
      hospitalOrClinic,
      contactNumber,
      appointmentDate,
      appointmentTime,
      reasonForVisit,
      preparationNotes,
      consultationFee,
      followUpDate,
    } = req.body;

    if (
      !familyMemberId ||
      !doctorName ||
      !specialization ||
      !hospitalOrClinic ||
      !appointmentDate ||
      !appointmentTime
    ) {
      return res.status(400).json({
        success: false,
        message:
          'Please provide family member, doctor name, specialization, hospital, date, and time.',
      });
    }

    if (!(await memberBelongsToUser(familyMemberId, userId))) {
      return res.status(403).json({
        success: false,
        message: 'This family member is not in your family account.',
      });
    }

    if (mongoose.connection.readyState === 1) {
      const appointment = await Appointment.create({
        userId,
        familyMemberId,
        doctorName,
        specialization,
        hospitalOrClinic,
        contactNumber: contactNumber || '',
        appointmentDate: new Date(appointmentDate),
        appointmentTime,
        reasonForVisit: reasonForVisit || '',
        preparationNotes: preparationNotes || '',
        consultationFee: consultationFee ? Number(consultationFee) : 0,
        followUpDate: followUpDate ? new Date(followUpDate) : undefined,
        status: 'scheduled',
      });

      await appointment.populate('familyMemberId', 'name relationship');

      return res.status(201).json({
        success: true,
        message: 'Doctor appointment scheduled successfully.',
        appointment,
      });
    } else {
      const newApp = {
        _id: `app-${Date.now()}`,
        userId,
        familyMemberId,
        doctorName,
        specialization,
        hospitalOrClinic,
        contactNumber: contactNumber || '',
        appointmentDate: new Date(appointmentDate),
        appointmentTime,
        reasonForVisit: reasonForVisit || '',
        preparationNotes: preparationNotes || '',
        consultationFee: consultationFee ? Number(consultationFee) : 0,
        followUpDate: followUpDate ? new Date(followUpDate) : undefined,
        status: 'scheduled',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockStore.appointments.push(newApp);

      const member = mockStore.familyMembers.find((fm) => fm._id === familyMemberId);

      return res.status(201).json({
        success: true,
        message: 'Doctor appointment scheduled successfully.',
        appointment: {
          ...newApp,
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

// @desc    Update appointment details or status
// @route   PUT /api/appointments/:id
// @access  Private
export const updateAppointment = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;
    const updates = pickFields(req.body, APPOINTMENT_FIELDS);
    if (updates.familyMemberId && !(await memberBelongsToUser(updates.familyMemberId, userId))) {
      return res.status(403).json({ success: false, message: 'This family member is not in your family account.' });
    }

    if (mongoose.connection.readyState === 1) {
      const appointment = await Appointment.findOne({ _id: id, userId });
      if (!appointment) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found or not authorized.',
        });
      }

      Object.assign(appointment, updates);
      await appointment.save();
      await appointment.populate('familyMemberId', 'name relationship');

      return res.json({
        success: true,
        message: 'Appointment updated successfully.',
        appointment,
      });
    } else {
      const app = mockStore.appointments.find(
        (a) => a._id === id && (a.userId === userId || a.userId === userId.toString())
      );
      if (!app) {
        return res.status(404).json({
          success: false,
          message: 'Appointment not found or not authorized.',
        });
      }

      Object.assign(app, updates, { updatedAt: new Date() });
      const member = mockStore.familyMembers.find((fm) => fm._id === app.familyMemberId);

      return res.json({
        success: true,
        message: 'Appointment updated successfully.',
        appointment: {
          ...app,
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

// @desc    Delete an appointment
// @route   DELETE /api/appointments/:id
// @access  Private
export const deleteAppointment = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      const appointment = await Appointment.findOne({ _id: id, userId });
      if (!appointment) {
        return res.status(404).json({ success: false, message: 'Appointment not found.' });
      }

      await Appointment.deleteOne({ _id: id });

      return res.json({
        success: true,
        message: 'Appointment deleted successfully.',
      });
    } else {
      const index = mockStore.appointments.findIndex(
        (a) => a._id === id && (a.userId === userId || a.userId === userId.toString())
      );
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Appointment not found.' });
      }

      mockStore.appointments.splice(index, 1);
      return res.json({
        success: true,
        message: 'Appointment deleted successfully.',
      });
    }
  } catch (error) {
    next(error);
  }
};

