import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { RefreshToken } from '../models/RefreshToken.js';

const ACCESS_COOKIE_NAME = 'accessToken';
const REFRESH_COOKIE_NAME = 'refreshToken';

const resolveAccessSecret = () => process.env.ACCESS_TOKEN_SECRET || process.env.JWT_SECRET;
const resolveRefreshSecret = () => process.env.REFRESH_TOKEN_SECRET || process.env.JWT_SECRET;

const parseDurationToMs = (value, fallbackMs) => {
  if (!value) return fallbackMs;
  if (/^\d+$/.test(value)) return Number(value) * 1000;

  const match = /^(\d+)([smhd])$/.exec(value);
  if (!match) return fallbackMs;

  const amount = Number(match[1]);
  const unit = match[2];

  const unitMs = {
    s: 1000,
    m: 60 * 1000,
    h: 60 * 60 * 1000,
    d: 24 * 60 * 60 * 1000
  };

  return amount * unitMs[unit];
};

const getCookieOptions = (maxAgeMs) => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
  maxAge: maxAgeMs
});

export const getAccessTokenConfig = () => {
  const secret = resolveAccessSecret();
  if (!secret) throw new Error('ACCESS_TOKEN_SECRET or JWT_SECRET must be defined');
  const expiresIn = process.env.ACCESS_TOKEN_EXPIRES_IN || '15m';
  const maxAgeMs = parseDurationToMs(expiresIn, 15 * 60 * 1000);
  return { secret, expiresIn, maxAgeMs };
};

export const getRefreshTokenConfig = () => {
  const secret = resolveRefreshSecret();
  if (!secret) throw new Error('REFRESH_TOKEN_SECRET or JWT_SECRET must be defined');
  const expiresIn = process.env.REFRESH_TOKEN_EXPIRES_IN || '7d';
  const maxAgeMs = parseDurationToMs(expiresIn, 7 * 24 * 60 * 60 * 1000);
  return { secret, expiresIn, maxAgeMs };
};

export const hashToken = (token) => crypto.createHash('sha256').update(token).digest('hex');

export const generateAccessToken = (userId) => {
  const { secret, expiresIn } = getAccessTokenConfig();
  return jwt.sign({ id: userId, type: 'access' }, secret, { expiresIn });
};

const generateRawRefreshToken = (userId, jti) => {
  const { secret, expiresIn } = getRefreshTokenConfig();
  return jwt.sign({ id: userId, jti, type: 'refresh' }, secret, { expiresIn });
};

export const verifyAccessToken = (token) => {
  const { secret } = getAccessTokenConfig();
  return jwt.verify(token, secret);
};

export const verifyRefreshToken = (token) => {
  const { secret } = getRefreshTokenConfig();
  return jwt.verify(token, secret);
};

export const setAuthCookies = (res, accessToken, refreshToken) => {
  const accessConfig = getAccessTokenConfig();
  const refreshConfig = getRefreshTokenConfig();

  res.cookie(ACCESS_COOKIE_NAME, accessToken, getCookieOptions(accessConfig.maxAgeMs));
  res.cookie(REFRESH_COOKIE_NAME, refreshToken, getCookieOptions(refreshConfig.maxAgeMs));
};

export const clearAuthCookies = (res) => {
  const expiredOptions = {
    ...getCookieOptions(0),
    expires: new Date(0)
  };
  res.cookie(ACCESS_COOKIE_NAME, '', expiredOptions);
  res.cookie(REFRESH_COOKIE_NAME, '', expiredOptions);
};

export const createRefreshSession = async ({ userId, ip, userAgent }) => {
  const jti = crypto.randomBytes(16).toString('hex');
  const refreshToken = generateRawRefreshToken(userId, jti);
  const refreshHash = hashToken(refreshToken);
  const { maxAgeMs } = getRefreshTokenConfig();

  await RefreshToken.create({
    user: userId,
    tokenHash: refreshHash,
    jti,
    userAgent: userAgent || '',
    createdByIp: ip || '',
    expiresAt: new Date(Date.now() + maxAgeMs)
  });

  return { refreshToken, refreshHash };
};

export const revokeRefreshToken = async (rawToken) => {
  if (!rawToken) return;
  const tokenHash = hashToken(rawToken);
  await RefreshToken.findOneAndUpdate(
    { tokenHash, revokedAt: null },
    {
      revokedAt: new Date()
    }
  );
};

export const revokeAllUserRefreshTokens = async (userId) => {
  if (!userId) return;
  await RefreshToken.updateMany(
    { user: userId, revokedAt: null },
    {
      revokedAt: new Date()
    }
  );
};

const assertRefreshRecordActive = (record) => {
  if (!record) return false;
  if (record.revokedAt) return false;
  if (record.expiresAt <= new Date()) return false;
  return true;
};

export const rotateRefreshSession = async ({ rawRefreshToken, ip, userAgent }) => {
  const payload = verifyRefreshToken(rawRefreshToken);
  if (payload.type !== 'refresh' || !payload.id || !payload.jti) {
    throw new Error('Invalid refresh token payload');
  }

  const tokenHash = hashToken(rawRefreshToken);
  const existingToken = await RefreshToken.findOne({ tokenHash });

  if (!assertRefreshRecordActive(existingToken) || existingToken.jti !== payload.jti) {
    await revokeAllUserRefreshTokens(payload.id);
    throw new Error('Refresh token is no longer valid');
  }

  const jti = crypto.randomBytes(16).toString('hex');
  const nextRefreshToken = generateRawRefreshToken(payload.id, jti);
  const nextRefreshHash = hashToken(nextRefreshToken);
  const { maxAgeMs } = getRefreshTokenConfig();

  existingToken.revokedAt = new Date();
  existingToken.replacedByHash = nextRefreshHash;
  await existingToken.save();

  await RefreshToken.create({
    user: payload.id,
    tokenHash: nextRefreshHash,
    jti,
    userAgent: userAgent || '',
    createdByIp: ip || '',
    expiresAt: new Date(Date.now() + maxAgeMs)
  });

  const accessToken = generateAccessToken(payload.id);

  return {
    userId: payload.id,
    accessToken,
    refreshToken: nextRefreshToken
  };
};

export const getRefreshTokenFromRequest = (req) => req.cookies?.[REFRESH_COOKIE_NAME] || null;

export const getAccessTokenFromRequest = (req) => {
  if (req.cookies?.[ACCESS_COOKIE_NAME]) return req.cookies[ACCESS_COOKIE_NAME];
  if (req.headers.authorization?.startsWith('Bearer ')) {
    return req.headers.authorization.split(' ')[1];
  }
  return null;
};

export const buildAuthResponse = (user) => ({
  success: true,
  user: {
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar,
    bio: user.bio,
    headline: user.headline
  }
});
