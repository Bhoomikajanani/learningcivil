import { User } from '../models/User.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import {
  buildAuthResponse,
  clearAuthCookies,
  createRefreshSession,
  generateAccessToken,
  getRefreshTokenFromRequest,
  revokeRefreshToken,
  rotateRefreshSession,
  setAuthCookies
} from '../utils/tokenService.js';

const issueAuthSession = async (req, res, user, statusCode) => {
  const accessToken = generateAccessToken(user._id);
  const { refreshToken } = await createRefreshSession({
    userId: user._id,
    ip: req.ip,
    userAgent: req.get('user-agent')
  });

  setAuthCookies(res, accessToken, refreshToken);
  res.status(statusCode).json(buildAuthResponse(user));
};

export const signup = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    res.status(409);
    throw new Error('User with this email already exists');
  }

  const user = await User.create({
    name,
    email,
    password
  });

  await issueAuthSession(req, res, user, 201);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email }).select('+password');
  if (!user || !(await user.comparePassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  user.lastLoginAt = new Date();
  await user.save({ validateBeforeSave: false });

  await issueAuthSession(req, res, user, 200);
});

export const logout = asyncHandler(async (req, res) => {
  const rawRefreshToken = getRefreshTokenFromRequest(req);
  await revokeRefreshToken(rawRefreshToken);
  clearAuthCookies(res);

  res.status(200).json({ success: true, message: 'Logged out successfully' });
});

export const refreshSession = asyncHandler(async (req, res) => {
  const rawRefreshToken = getRefreshTokenFromRequest(req);

  if (!rawRefreshToken) {
    clearAuthCookies(res);
    res.status(401);
    throw new Error('Refresh token missing');
  }

  try {
    const rotated = await rotateRefreshSession({
      rawRefreshToken,
      ip: req.ip,
      userAgent: req.get('user-agent')
    });

    const user = await User.findById(rotated.userId).select('-password');
    if (!user) {
      clearAuthCookies(res);
      res.status(401);
      throw new Error('User not found for this session');
    }

    setAuthCookies(res, rotated.accessToken, rotated.refreshToken);
    res.status(200).json(buildAuthResponse(user));
  } catch (error) {
    clearAuthCookies(res);
    res.status(401);
    throw new Error('Unable to refresh session');
  }
});

export const getMe = asyncHandler(async (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user
  });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const fieldsToUpdate = {
    name: req.body.name,
    headline: req.body.headline,
    bio: req.body.bio,
    avatar: req.body.avatar
  };

  Object.keys(fieldsToUpdate).forEach((key) => fieldsToUpdate[key] === undefined && delete fieldsToUpdate[key]);

  const user = await User.findByIdAndUpdate(req.user._id, fieldsToUpdate, {
    new: true,
    runValidators: true
  }).select('-password');

  res.status(200).json({ success: true, user });
});

