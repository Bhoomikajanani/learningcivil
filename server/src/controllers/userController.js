import mongoose from 'mongoose';
import { User } from '../models/User.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { revokeAllUserRefreshTokens } from '../utils/tokenService.js';

export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });

  res.status(200).json({
    success: true,
    data: users
  });
});

export const updateUserRole = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid user ID');
  }

  if (!['student', 'admin'].includes(role)) {
    res.status(400);
    throw new Error('Role must be either student or admin');
  }

  if (req.user._id.toString() === id && role !== 'admin') {
    res.status(400);
    throw new Error('You cannot remove your own admin role');
  }

  if (role !== 'admin') {
    const targetUser = await User.findById(id).select('role');
    if (!targetUser) {
      res.status(404);
      throw new Error('User not found');
    }
    if (targetUser.role === 'admin') {
      const adminCount = await User.countDocuments({ role: 'admin' });
      if (adminCount <= 1) {
        res.status(400);
        throw new Error('At least one admin must remain in the platform');
      }
    }
  }

  const user = await User.findByIdAndUpdate(
    id,
    { role },
    { new: true, runValidators: true }
  ).select('-password');

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  res.status(200).json({ success: true, data: user });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    res.status(400);
    throw new Error('Invalid user ID');
  }

  const user = await User.findById(id);

  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  if (req.user._id.toString() === id) {
    res.status(400);
    throw new Error('You cannot delete your own account from the admin panel');
  }

  if (user.role === 'admin') {
    const adminCount = await User.countDocuments({ role: 'admin' });
    if (adminCount <= 1) {
      res.status(400);
      throw new Error('At least one admin must remain in the platform');
    }
  }

  await revokeAllUserRefreshTokens(user._id);
  await user.deleteOne();

  res.status(200).json({ success: true, message: 'User deleted successfully' });
});

