import mongoose from 'mongoose';

const refreshTokenSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    tokenHash: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    jti: {
      type: String,
      required: true,
      unique: true
    },
    userAgent: {
      type: String,
      default: ''
    },
    createdByIp: {
      type: String,
      default: ''
    },
    replacedByHash: {
      type: String,
      default: ''
    },
    revokedAt: {
      type: Date,
      default: null
    },
    expiresAt: {
      type: Date,
      required: true,
      index: true
    }
  },
  { timestamps: true }
);

refreshTokenSchema.virtual('isActive').get(function isActive() {
  return !this.revokedAt && this.expiresAt > new Date();
});

export const RefreshToken = mongoose.model('RefreshToken', refreshTokenSchema);
