
import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import User from '../models/User.js';
import { ok, asyncHandler } from '../utils/http.js';

const cookieName = () =>
  process.env.COOKIE_NAME || 'real_estates_token';

const cookieOptions = () => {
  const isProduction = process.env.NODE_ENV === 'production';

  return {
    httpOnly: true,
    secure: isProduction,
    sameSite: isProduction ? 'none' : 'lax',
    path: '/',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
};

const publicUser = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  phone: user.phone,
  role: user.role,
  createdAt: user.createdAt,
});

function setSession(res, user) {
  const token = jwt.sign(
    { sub: user._id },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    }
  );

  res.cookie(cookieName(), token, cookieOptions());
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, phone, password } = req.body;

  if (
    !name ||
    !email ||
    !password ||
    password.length < 8
  ) {
    return res.status(400).json({
      success: false,
      message:
        'Please provide name, valid email and a password of at least 8 characters.',
    });
  }

  const normalizedEmail = email.toLowerCase();

  if (await User.exists({ email: normalizedEmail })) {
    return res.status(409).json({
      success: false,
      message: 'Email is already registered.',
      errors: {
        email: 'Email is already registered',
      },
    });
  }

  const user = await User.create({
    name,
    email: normalizedEmail,
    phone,
    password: await bcrypt.hash(password, 12),
  });

  setSession(res, user);

  ok(res, { user: publicUser(user) }, 'Account created.');
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({
    email: email?.toLowerCase(),
  }).select('+password');

  if (
    !user ||
    !await bcrypt.compare(password || '', user.password)
  ) {
    return res.status(401).json({
      success: false,
      message: 'Email or password is incorrect.',
    });
  }

  setSession(res, user);

  ok(res, { user: publicUser(user) }, 'Signed in.');
});

export const logout = asyncHandler(async (_req, res) => {
  const { maxAge, ...clearOptions } = cookieOptions();

  res.clearCookie(cookieName(), clearOptions);

  ok(res, null, 'Signed out.');
});

export const me = asyncHandler(async (req, res) => {
  ok(res, { user: publicUser(req.user) });
});

export const forgot = asyncHandler(async (req, res) => {
  const user = await User.findOne({
    email: req.body.email?.toLowerCase(),
  });

  if (user) {
    const raw = crypto.randomBytes(32).toString('hex');

    user.resetTokenHash = crypto
      .createHash('sha256')
      .update(raw)
      .digest('hex');

    user.resetTokenExpires = Date.now() + 30 * 60 * 1000;

    await user.save();

    if (process.env.NODE_ENV !== 'production') {
      console.log(
        `Password reset URL: ${
          process.env.FRONTEND_URL || 'http://localhost:5173'
        }/reset-password/${raw}`
      );
    }
  }

  ok(
    res,
    null,
    'If the account exists, password reset instructions will be sent.'
  );
});

export const reset = asyncHandler(async (req, res) => {
  const hash = crypto
    .createHash('sha256')
    .update(req.params.token)
    .digest('hex');

  const user = await User.findOne({
    resetTokenHash: hash,
    resetTokenExpires: { $gt: Date.now() },
  }).select('+password');

  if (!user) {
    return res.status(400).json({
      success: false,
      message: 'Reset link is invalid or expired.',
    });
  }

  if (!req.body.password || req.body.password.length < 8) {
    return res.status(400).json({
      success: false,
      message: 'Password must be at least 8 characters.',
    });
  }

  user.password = await bcrypt.hash(req.body.password, 12);
  user.resetTokenHash = undefined;
  user.resetTokenExpires = undefined;

  await user.save();

  ok(res, null, 'Password updated.');
});
