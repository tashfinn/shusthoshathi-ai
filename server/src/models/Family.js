import mongoose from 'mongoose';

const familySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Family name is required'],
      trim: true,
      default: 'My Family',
    },
    primaryUserId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'FamilyMember',
      },
    ],
    inviteCode: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Family = mongoose.model('Family', familySchema);
export default Family;

