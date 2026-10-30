import { Router } from 'express';
import { randomBytes, createHash } from 'node:crypto';

import { endSession, startSession } from '../middleware/auth.js';

import {
  createUser,
  EMAIL_PATTERN,
  findByEmail,
  MIN_PASSWORD_LENGTH,
  normalizeEmail,
  toPublicUser,
  touchLastLogin,
  verifySecret,
  hashSecret,
} from '../models/users.js';

import { query } from '../db/pool.js';
import { sendTelegramMessage } from '../telegram.js';
import { fail, ok } from './respond.js';

const router = Router();
const resetAttempts = new Map();

function passwordResetRateLimit(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxAttempts = 3;

  let record = resetAttempts.get(ip);

  if (!record || now - record.startedAt >= windowMs) {
    record = { count: 0, startedAt: now };
  }

  if (record.count >= maxAttempts) {
    return fail(
      res,
      429,
      'Too many password reset requests. Please try again in 15 minutes.'
    );
  }

  record.count += 1;
  resetAttempts.set(ip, record);

  next();
}

const hashToken = (token) =>
  createHash('sha256').update(token).digest('hex');

// SIGNUP
router.post('/signup', async (req, res) => {
  const { email, password, firstName } = req.body ?? {};

  if (!email || !password) {
    return fail(res, 400, 'Email and password are required.');
  }

  if (!EMAIL_PATTERN.test(normalizeEmail(email))) {
    return fail(res, 400, 'Enter a valid email address.');
  }

  if (String(password).length < MIN_PASSWORD_LENGTH) {
    return fail(
      res,
      400,
      `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
    );
  }

  let row;

  try {
    row = await createUser({
      email,
      password: String(password),
      firstName: String(firstName ?? '').trim(),
    });
  } catch (err) {
    if (err.code === '23505') {
      return fail(res, 409, 'An account with this email already exists.');
    }
    throw err;
  }

  startSession(res, row.id);
  ok(res, { user: toPublicUser(row) }, 201);
});

// LOGIN
router.post('/login', async (req, res) => {
  const { email, password } = req.body ?? {};

  if (!email || !password) {
    return fail(res, 400, 'Email and password are required.');
  }

  const row = await findByEmail(email);

  if (!row || !(await verifySecret(String(password), row.password_hash))) {
    return fail(res, 401, 'Invalid email or password.');
  }

  if (row.status !== 'active') {
    return fail(res, 403, 'This account has been suspended.');
  }

  await touchLastLogin(row.id);
  startSession(res, row.id);

  ok(res, { user: toPublicUser(row) });
});

// LOGOUT
router.post('/logout', (req, res) => {
  endSession(res);
  ok(res, { message: 'Signed out.' });
});

// REQUEST PASSWORD RESET
router.post('/forgot-password', async (req, res) => {
  const email = normalizeEmail(req.body?.email);

  if (!EMAIL_PATTERN.test(email)) {
    return fail(res, 400, 'Enter a valid email address.');
  }

  const browserToken = randomBytes(32).toString('hex');
  const browserTokenHash = hashToken(browserToken);

  const user = await findByEmail(email);

  const { rows } = await query(
    `INSERT INTO password_reset_requests
      (user_id, email, browser_token_hash)
     VALUES ($1, $2, $3)
     RETURNING id`,
    [user?.id ?? null, email, browserTokenHash]
  );

  // Only notify Telegram for an existing account.
  if (user) {
    const requestId = rows[0].id;

    const keyboard = {
      inline_keyboard: [
        [
          {
            text: 'Approve',
            callback_data: `pr:approve:${requestId}`,
          },
          {
            text: 'Reject',
            callback_data: `pr:reject:${requestId}`,
          },
        ],
      ],
    };

    try {
      await sendTelegramMessage(
        `MallHub Password Reset Request\n\nEmail: ${email}\n\nPlease approve or reject this request.`,
        keyboard
      );
    } catch (error) {
      console.error('Telegram notification failed:', error.message);

      await query(
        `UPDATE password_reset_requests
         SET status = 'expired'
         WHERE id = $1 AND status = 'pending'`,
        [requestId]
      );

      return fail(res, 503, 'Unable to process your request right now.');
    }
  }

  ok(res, {
    message: 'If that account exists, your request has been submitted for review.',
    requestToken: browserToken,
  });
});

// CHECK RESET REQUEST STATUS
router.post('/forgot-password', passwordResetRateLimit, async (req, res) => {
  const token = String(req.body?.requestToken ?? '');

  if (!/^[a-f0-9]{64}$/i.test(token)) {
    return fail(res, 400, 'Invalid request.');
  }

  const { rows } = await query(
    `SELECT
       CASE
         WHEN status = 'pending'
          AND created_at < now() - interval '30 minutes'
         THEN 'expired'
         ELSE status
       END AS status
     FROM password_reset_requests
     WHERE browser_token_hash = $1
     LIMIT 1`,
    [hashToken(token)]
  );

  ok(res, {
    status: rows[0]?.status ?? 'pending',
  });
});

// COMPLETE PASSWORD RESET
router.post('/reset-password', async (req, res) => {
  const token = String(req.body?.requestToken ?? '');
  const password = String(req.body?.password ?? '');

  if (!/^[a-f0-9]{64}$/i.test(token)) {
    return fail(res, 400, 'Invalid reset request.');
  }

  if (password.length < MIN_PASSWORD_LENGTH) {
    return fail(
      res,
      400,
      `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`
    );
  }

  const passwordHash = await hashSecret(password);

  const { rows } = await query(
    `WITH claimed AS (
       UPDATE password_reset_requests
       SET status = 'completed',
           completed_at = now()
       WHERE browser_token_hash = $1
         AND status = 'approved'
         AND expires_at > now()
         AND user_id IS NOT NULL
       RETURNING user_id
     )
     UPDATE users
     SET password_hash = $2
     WHERE id = (SELECT user_id FROM claimed)
     RETURNING id`,
    [hashToken(token), passwordHash]
  );

  if (!rows.length) {
    return fail(
      res,
      400,
      'This reset request is not approved or has expired.'
    );
  }

  ok(res, {
    message: 'Your password has been changed successfully.',
  });
});

export default router;
