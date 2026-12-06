import mongoose from 'mongoose';
import ChatConversation from '../models/ChatConversation.js';
import { generateHealthAssistantResponse } from '../services/aiService.js';
import { mockStore } from '../utils/mockStore.js';

// @desc    Send a message to the AI Health Assistant
// @route   POST /api/ai/chat
// @access  Private
export const sendChatMessage = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { message, conversationId, language, history } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Message content cannot be empty.',
      });
    }

    // Retrieve previous messages for context
    let previousMessages = [];
    if (Array.isArray(history) && history.length > 0) {
      previousMessages = history;
    } else if (conversationId) {
      if (mongoose.connection.readyState === 1) {
        if (mongoose.isValidObjectId(conversationId)) {
          const existingConv = await ChatConversation.findOne({ _id: conversationId, userId });
          if (existingConv && Array.isArray(existingConv.messages)) {
            previousMessages = existingConv.messages;
          }
        }
      } else {
        const existingConv = mockStore.chatConversations.find(
          (c) =>
            c._id === conversationId &&
            (c.userId === userId || c.userId === userId.toString())
        );
        if (existingConv && Array.isArray(existingConv.messages)) {
          previousMessages = existingConv.messages;
        }
      }
    }

    // Generate clinical-safety response with context awareness
    const aiResult = await generateHealthAssistantResponse(
      message.trim(),
      previousMessages,
      language,
      { oidcToken: req.headers['x-vercel-oidc-token'] }
    );

    if (mongoose.connection.readyState === 1) {
      let conversation;
      if (conversationId && mongoose.isValidObjectId(conversationId)) {
        conversation = await ChatConversation.findOne({ _id: conversationId, userId });
      }

      if (!conversation) {
        // Create title from first 6 words of user message
        const titleWords = message.trim().split(' ').slice(0, 6).join(' ');
        conversation = await ChatConversation.create({
          userId,
          title: titleWords || 'Health Consultation',
          language: language || (aiResult.isEmergencyWarning ? 'bn' : 'en'),
          messages: [],
        });
      }

      // Append user message
      conversation.messages.push({
        sender: 'user',
        content: message.trim(),
        timestamp: new Date(),
      });

      // Append AI response
      conversation.messages.push({
        sender: 'assistant',
        content: aiResult.content,
        timestamp: new Date(),
        isEmergencyWarning: aiResult.isEmergencyWarning,
        disclaimerIncluded: aiResult.disclaimerIncluded,
        source: aiResult.source,
      });

      await conversation.save();

      return res.json({
        success: true,
        conversationId: conversation._id,
        reply: aiResult.content,
        source: aiResult.source,
        isEmergencyWarning: aiResult.isEmergencyWarning,
        disclaimerIncluded: aiResult.disclaimerIncluded,
        model: aiResult.model || null,
      });
    } else {
      // In-memory fallback
      let conversation = mockStore.chatConversations.find(
        (c) =>
          c._id === conversationId &&
          (c.userId === userId || c.userId === userId.toString())
      );

      if (!conversation) {
        const titleWords = message.trim().split(' ').slice(0, 6).join(' ');
        conversation = {
          _id: `conv-${Date.now()}`,
          userId,
          title: titleWords || 'Health Consultation',
          language: language || 'bn',
          messages: [],
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        mockStore.chatConversations.push(conversation);
      }

      conversation.messages.push({
        sender: 'user',
        content: message.trim(),
        timestamp: new Date(),
      });

      conversation.messages.push({
        sender: 'assistant',
        content: aiResult.content,
        timestamp: new Date(),
        isEmergencyWarning: aiResult.isEmergencyWarning,
        disclaimerIncluded: aiResult.disclaimerIncluded,
        source: aiResult.source,
      });

      return res.json({
        success: true,
        conversationId: conversation._id,
        reply: aiResult.content,
        source: aiResult.source,
        isEmergencyWarning: aiResult.isEmergencyWarning,
        disclaimerIncluded: aiResult.disclaimerIncluded,
        model: aiResult.model || null,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's chat conversations list
// @route   GET /api/ai/conversations
// @access  Private
export const getConversations = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;

    if (mongoose.connection.readyState === 1) {
      const conversations = await ChatConversation.find({ userId })
        .select('title language updatedAt createdAt')
        .sort({ updatedAt: -1 });

      return res.json({
        success: true,
        conversations,
      });
    } else {
      const conversations = mockStore.chatConversations
        .filter((c) => c.userId === userId || c.userId === userId.toString())
        .map((c) => ({
          _id: c._id,
          title: c.title,
          language: c.language,
          createdAt: c.createdAt,
          updatedAt: c.updatedAt,
        }))
        .reverse();

      return res.json({
        success: true,
        conversations,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get a single conversation with all messages
// @route   GET /api/ai/conversations/:id
// @access  Private
export const getConversationById = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ success: false, message: 'Invalid conversation ID' });
      }

      const conversation = await ChatConversation.findOne({ _id: id, userId });
      if (!conversation) {
        return res.status(404).json({ success: false, message: 'Conversation not found' });
      }

      return res.json({
        success: true,
        conversation,
      });
    } else {
      const conversation = mockStore.chatConversations.find(
        (c) =>
          c._id === id &&
          (c.userId === userId || c.userId === userId.toString())
      );

      if (!conversation) {
        return res.status(404).json({ success: false, message: 'Conversation not found in session' });
      }

      return res.json({
        success: true,
        conversation,
      });
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a conversation
// @route   DELETE /api/ai/conversations/:id
// @access  Private
export const deleteConversation = async (req, res, next) => {
  try {
    const userId = req.user._id || req.user.id;
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      if (!mongoose.isValidObjectId(id)) {
        return res.status(400).json({ success: false, message: 'Invalid conversation ID' });
      }

      const conversation = await ChatConversation.findOneAndDelete({ _id: id, userId });
      if (!conversation) {
        return res.status(404).json({ success: false, message: 'Conversation not found' });
      }

      return res.json({
        success: true,
        message: 'Conversation deleted successfully.',
      });
    } else {
      const index = mockStore.chatConversations.findIndex(
        (c) =>
          c._id === id &&
          (c.userId === userId || c.userId === userId.toString())
      );

      if (index === -1) {
        return res.status(404).json({ success: false, message: 'Conversation not found in session' });
      }

      mockStore.chatConversations.splice(index, 1);

      return res.json({
        success: true,
        message: 'Conversation deleted successfully.',
      });
    }
  } catch (error) {
    next(error);
  }
};
