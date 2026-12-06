import mongoose from 'mongoose';
import EmergencyContact from '../models/EmergencyContact.js';
import { mockStore } from '../utils/mockStore.js';
import { pickFields } from '../utils/ownership.js';

// Official National Emergency Services in Bangladesh
export const NATIONAL_EMERGENCY_SERVICES = [
  {
    _id: 'nat-999',
    name: 'National Emergency Service (999)',
    relationship: 'National Emergency Hotline',
    phoneNumber: '999',
    hospitalOrService: 'Police, Fire Service & Government Ambulance',
    address: 'Nationwide (Toll-Free 24/7)',
    isPriority: true,
    isNationalService: true,
  },
  {
    _id: 'nat-16263',
    name: 'Shastho Batayon (16263)',
    relationship: 'Ministry of Health & Family Welfare Helpline',
    phoneNumber: '16263',
    hospitalOrService: 'Government Telemedicine & Health Information Service (DGHS)',
    address: 'Nationwide 24/7 Doctor Consultations',
    isPriority: true,
    isNationalService: true,
  },
  {
    _id: 'nat-333',
    name: 'National Information Center (333)',
    relationship: 'Government Citizen Services',
    phoneNumber: '333',
    hospitalOrService: 'Citizen Services & Health Information Support',
    address: 'Nationwide Toll-Free Support',
    isPriority: false,
    isNationalService: true,
  },
  {
    _id: 'nat-10655',
    name: 'IEDCR Control Room (10655)',
    relationship: 'Epidemic & Disease Control Support',
    phoneNumber: '10655',
    hospitalOrService: 'Institute of Epidemiology, Disease Control and Research',
    address: 'Mohakhali, Dhaka',
    isPriority: false,
    isNationalService: true,
  },
];

// @desc    Get all emergency contacts (Personal + National)
// @route   GET /api/emergency
// @access  Private
export const getEmergencyContacts = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;

    let personalContacts = [];

    if (mongoose.connection.readyState === 1) {
      personalContacts = await EmergencyContact.find({ userId }).sort({
        isPriority: -1,
        createdAt: -1,
      });
    } else {
      personalContacts = mockStore.emergencyContacts.filter(
        (c) =>
          !c.isNationalService &&
          (c.userId === userId || c.userId === userId.toString())
      );
    }

    return res.json({
      success: true,
      nationalServices: NATIONAL_EMERGENCY_SERVICES,
      personalContacts,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a personal emergency contact
// @route   POST /api/emergency
// @access  Private
export const addEmergencyContact = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const {
      name,
      relationship,
      phoneNumber,
      alternatePhone,
      hospitalOrService,
      address,
      isPriority,
    } = req.body;

    if (!name || !relationship || !phoneNumber) {
      return res.status(400).json({
        success: false,
        message: 'Name, relationship, and phone number are required.',
      });
    }

    if (mongoose.connection.readyState === 1) {
      const contact = await EmergencyContact.create({
        userId,
        name,
        relationship,
        phoneNumber,
        alternatePhone: alternatePhone || '',
        hospitalOrService: hospitalOrService || '',
        address: address || '',
        isPriority: Boolean(isPriority),
        isNationalService: false,
      });

      return res.status(201).json({
        success: true,
        message: 'Emergency contact saved successfully.',
        contact,
      });
    } else {
      const newContact = {
        _id: `ec-${Date.now()}`,
        userId,
        name,
        relationship,
        phoneNumber,
        alternatePhone: alternatePhone || '',
        hospitalOrService: hospitalOrService || '',
        address: address || '',
        isPriority: Boolean(isPriority),
        isNationalService: false,
        createdAt: new Date(),
      };

      mockStore.emergencyContacts.push(newContact);

      return res.status(201).json({
        success: true,
        message: 'Emergency contact saved successfully.',
        contact: newContact,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update an emergency contact
// @route   PUT /api/emergency/:id
// @access  Private
export const updateEmergencyContact = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;
    const updates = pickFields(req.body, ['name','relationship','phoneNumber','hospitalOrService','address','isPriority']);

    if (id.startsWith('nat-')) {
      return res.status(400).json({
        success: false,
        message: 'Official national emergency numbers cannot be modified.',
      });
    }

    if (mongoose.connection.readyState === 1) {
      const contact = await EmergencyContact.findOne({ _id: id, userId });
      if (!contact) {
        return res.status(404).json({ success: false, message: 'Emergency contact not found.' });
      }

      Object.assign(contact, updates);
      await contact.save();

      return res.json({
        success: true,
        message: 'Emergency contact updated successfully.',
        contact,
      });
    } else {
      const contact = mockStore.emergencyContacts.find(
        (c) => c._id === id && (c.userId === userId || c.userId === userId.toString())
      );
      if (!contact) {
        return res.status(404).json({ success: false, message: 'Emergency contact not found.' });
      }

      Object.assign(contact, updates);

      return res.json({
        success: true,
        message: 'Emergency contact updated successfully.',
        contact,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete an emergency contact
// @route   DELETE /api/emergency/:id
// @access  Private
export const deleteEmergencyContact = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;

    if (id.startsWith('nat-')) {
      return res.status(400).json({
        success: false,
        message: 'Official national emergency services cannot be deleted.',
      });
    }

    if (mongoose.connection.readyState === 1) {
      const contact = await EmergencyContact.findOne({ _id: id, userId });
      if (!contact) {
        return res.status(404).json({ success: false, message: 'Emergency contact not found.' });
      }

      await EmergencyContact.deleteOne({ _id: id });

      return res.json({
        success: true,
        message: 'Emergency contact removed successfully.',
      });
    } else {
      const index = mockStore.emergencyContacts.findIndex(
        (c) => c._id === id && (c.userId === userId || c.userId === userId.toString())
      );
      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Emergency contact not found.' });
      }

      mockStore.emergencyContacts.splice(index, 1);

      return res.json({
        success: true,
        message: 'Emergency contact removed successfully.',
      });
    }
  } catch (error) {
    next(error);
  }
};

