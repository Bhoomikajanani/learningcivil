import { User } from '../models/User.js';
import { asyncHandler } from './asyncHandler.js';
import { getAccessTokenFromRequest, verifyAccessToken } from '../utils/tokenService.js';

export const protect = asyncHandler(async (req, res, next) => {
  const token = getAccessTokenFromRequest(req);

  if (!token) {
    res.status(401);
    throw new Error('Not authorized. Token missing.');
  }

  try {
    const decoded = verifyAccessToken(token);
    if (decoded.type !== 'access') {
      res.status(401);
      throw new Error('Invalid token type');
    }
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      res.status(401);
      throw new Error('Not authorized. User not found.');
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401);
    throw new Error('Not authorized. Invalid token.');
  }
});

export const authorize = (...roles) => (req, res, next) => {
  if (!roles.includes(req.user.role)) {
    res.status(403);
    throw new Error('Forbidden. Insufficient permissions.');
  }
  next();
};

