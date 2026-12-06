import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Family from '../models/Family.js';
import FamilyMember from '../models/FamilyMember.js';
import { generateToken } from '../utils/jwt.js';
import { mockStore } from '../utils/mockStore.js';

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res, next) => {
  try {
    const { name, email, password, phone, preferredLanguage } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email, and password.',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (mongoose.connection.readyState === 1) {
      const existingUser = await User.findOne({ email: normalizedEmail });
      if (existingUser) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email address already exists.',
        });
      }

      // Create new user
      const user = await User.create({
        name,
        email: normalizedEmail,
        password,
        phone: phone || '',
        preferredLanguage: preferredLanguage || 'bn',
      });

      // Create default family group
      const family = await Family.create({
        name: `${name}'s Family`,
        primaryUserId: user._id,
        inviteCode: `SHUSTHO-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
      });

      // Create primary member ("Self")
      const primaryMember = await FamilyMember.create({
        familyId: family._id,
        userId: user._id,
        name: `${name} (Self)`,
        relationship: 'Self',
        isPrimary: true,
      });

      family.members.push(primaryMember._id);
      await family.save();

      user.familyId = family._id;
      await user.save();

      const token = generateToken(user._id);

      return res.status(201).json({
        success: true,
        message: 'Registration successful.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          preferredLanguage: user.preferredLanguage,
          familyId: family._id,
        },
      });
    } else {
      // In-memory fallback
      const existing = mockStore.users.find((u) => u.email === normalizedEmail);
      if (existing) {
        return res.status(400).json({
          success: false,
          message: 'An account with this email address already exists.',
        });
      }

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      const newUserId = `user-${Date.now()}`;
      const newFamilyId = `family-${Date.now()}`;
      const newMemberId = `member-${Date.now()}`;

      const newUser = {
        _id: newUserId,
        name,
        email: normalizedEmail,
        password: hashedPassword,
        phone: phone || '',
        role: 'user',
        preferredLanguage: preferredLanguage || 'bn',
        familyId: newFamilyId,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockStore.users.push(newUser);

      const newFamily = {
        _id: newFamilyId,
        name: `${name}'s Family`,
        primaryUserId: newUserId,
        members: [newMemberId],
        inviteCode: `SHUSTHO-${Math.random().toString(36).substring(2, 7).toUpperCase()}`,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      mockStore.families.push(newFamily);

      mockStore.familyMembers.push({
        _id: newMemberId,
        familyId: newFamilyId,
        userId: newUserId,
        name: `${name} (Self)`,
        relationship: 'Self',
        isPrimary: true,
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const token = generateToken(newUserId);

      return res.status(201).json({
        success: true,
        message: 'Registration successful (session store).',
        token,
        user: {
          id: newUserId,
          name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
          role: newUser.role,
          preferredLanguage: newUser.preferredLanguage,
          familyId: newFamilyId,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Login user & get token
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password.',
      });
    }

    const normalizedEmail = email.toLowerCase().trim();

    if (mongoose.connection.readyState === 1) {
      const user = await User.findOne({ email: normalizedEmail }).select('+password');
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      const isMatch = await user.matchPassword(password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      const token = generateToken(user._id);

      return res.json({
        success: true,
        message: 'Login successful.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          preferredLanguage: user.preferredLanguage,
          familyId: user.familyId,
        },
      });
    } else {
      // In-memory fallback
      const user = mockStore.users.find((u) => u.email === normalizedEmail);
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password.',
        });
      }

      const token = generateToken(user._id);

      return res.json({
        success: true,
        message: 'Login successful.',
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          preferredLanguage: user.preferredLanguage,
          familyId: user.familyId,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;

    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(userId).populate('familyId');
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found.',
        });
      }
      return res.json({
        success: true,
        user,
      });
    } else {
      const user = mockStore.users.find((u) => u._id === userId || u._id === userId.toString());
      if (!user) {
        return res.status(404).json({
          success: false,
          message: 'User not found in session.',
        });
      }
      const { password, ...safeUser } = user;
      const family = mockStore.families.find((f) => f._id === user.familyId);
      return res.json({
        success: true,
        user: {
          ...safeUser,
          familyId: family || null,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Update current user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { name, phone, preferredLanguage } = req.body;

    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(userId);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      if (name) user.name = name;
      if (phone !== undefined) user.phone = phone;
      if (preferredLanguage) user.preferredLanguage = preferredLanguage;

      await user.save();

      return res.json({
        success: true,
        message: 'Profile updated successfully.',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          preferredLanguage: user.preferredLanguage,
          familyId: user.familyId,
        },
      });
    } else {
      const user = mockStore.users.find((u) => u._id === userId || u._id === userId.toString());
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }

      if (name) user.name = name;
      if (phone !== undefined) user.phone = phone;
      if (preferredLanguage) user.preferredLanguage = preferredLanguage;
      user.updatedAt = new Date();

      return res.json({
        success: true,
        message: 'Profile updated successfully.',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
          preferredLanguage: user.preferredLanguage,
          familyId: user.familyId,
        },
      });
    }
  } catch (error) {
    next(error);
  }
};

