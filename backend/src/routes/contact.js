import { Router } from 'express';
import { query } from '../db/pool.js';
import { fail, ok } from './respond.js';

const router = Router();

const submissionAttempts = new Map();

function contactRateLimit(req, res, next) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const maxAttempts = 3;

  let record = submissionAttempts.get(ip);

  if (!record || now - record.startedAt >= windowMs) {
    record = { count: 0, startedAt: now };
  }

  if (record.count >= maxAttempts) {
    return fail(
      res,
      429,
      'Too many contact submissions. Please try again in 15 minutes.'
    );
  }

  record.count += 1;
  submissionAttempts.set(ip, record);

  next();
}

router.post('/', contactRateLimit, async (req, res) => {
  try {
    const name = typeof req.body?.name === 'string'
      ? req.body.name.trim()
      : '';

    const email = typeof req.body?.email === 'string'
      ? req.body.email.trim().toLowerCase()
      : '';

    const subject = typeof req.body?.subject === 'string'
      ? req.body.subject.trim()
      : '';

    const message = typeof req.body?.message === 'string'
      ? req.body.message.trim()
      : '';

    if (!name || !email || !subject || !message) {
      return fail(res, 400, 'Please complete all fields.');
    }

    if (name.length > 100) {
      return fail(res, 400, 'Name must be 100 characters or fewer.');
    }

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return fail(res, 400, 'Please enter a valid email address.');
    }

    if (subject.length > 150) {
      return fail(res, 400, 'Subject must be 150 characters or fewer.');
    }

    if (message.length > 5000) {
      return fail(res, 400, 'Message must be 5,000 characters or fewer.');
    }

    const result = await query(
      `INSERT INTO contact_messages (name, email, subject, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id, created_at`,
      [name, email, subject, message]
    );

    return ok(
      res,
      {
        message: 'Your message has been submitted successfully.',
        id: result.rows[0].id,
        createdAt: result.rows[0].created_at,
      },
      201
    );
  } catch (error) {
    console.error('Contact form submission failed:', error);
    return fail(res, 500, 'Unable to submit your message. Please try again.');
  }
});

export default router;
