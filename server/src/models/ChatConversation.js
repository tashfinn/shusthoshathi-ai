import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
  sender: {
    type: String,
    enum: ['user', 'assistant'],
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
  isEmergencyWarning: {
    type: Boolean,
    default: false,
  },
  disclaimerIncluded: {
    type: Boolean,
    default: true,
  },
});

const chatConversationSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    title: {
      type: String,
      default: 'Health Consultation',
      trim: true,
    },
    language: {
      type: String,
      enum: ['bn', 'en'],
      default: 'bn',
    },
    messages: [messageSchema],
  },
  {
    timestamps: true,
  }
);

const ChatConversation = mongoose.model('ChatConversation', chatConversationSchema);
export default ChatConversation;

