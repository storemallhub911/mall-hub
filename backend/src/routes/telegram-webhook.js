import { Router } from ‘express’;
import { query } from ‘../db/pool.js’;

const router = Router();

async function telegramRequest(method, body) {
const token = process.env.TELEGRAM_BOT_TOKEN;

const response = await fetch(
https://api.telegram.org/bot${token}/${method},
{
method: ‘POST’,
headers: { ‘Content-Type’: ‘application/json’ },
body: JSON.stringify(body),
}
);

const result = await response.json();

if (!result.ok) {
throw new Error(result.description || ‘Telegram API request failed.’);
}

return result;
}

router.post(’/’, async (req, res) => {
const expectedSecret = process.env.TELEGRAM_WEBHOOK_SECRET;
const receivedSecret = req.get(‘X-Telegram-Bot-Api-Secret-Token’);

if (!expectedSecret || receivedSecret !== expectedSecret) {
return res.sendStatus(401);
}

const callback = req.body?.callback_query;

if (!callback) {
return res.sendStatus(200);
}

try {
const chatId = String(callback.message?.chat?.id ?? ‘’);
const adminChatId = String(process.env.TELEGRAM_CHAT_ID ?? ‘’);
  if (chatId !== adminChatId) {
  await telegramRequest('answerCallbackQuery', {
    callback_query_id: callback.id,
    text: 'You are not authorized to approve requests.',
    show_alert: true,
  });

  return res.sendStatus(200);
}

const match = /^pr:(approve|reject):([0-9a-f-]{36})$/i.exec(
  callback.data ?? ''
);

if (!match) {
  await telegramRequest('answerCallbackQuery', {
    callback_query_id: callback.id,
    text: 'Invalid request.',
    show_alert: true,
  });

  return res.sendStatus(200);
}

const [, action, requestId] = match;
const newStatus = action === 'approve' ? 'approved' : 'rejected';

const { rows } = await query(
  `UPDATE password_reset_requests
   SET status = $1,
       approved_at = CASE WHEN $1 = 'approved' THEN now() ELSE NULL END,
       expires_at = CASE WHEN $1 = 'approved'
                         THEN now() + interval '15 minutes'
                         ELSE NULL END
   WHERE id = $2
     AND status = 'pending'
     AND created_at > now() - interval '30 minutes'
   RETURNING id`,
  [newStatus, requestId]
);

const message = rows.length
  ? `Password reset request ${newStatus}.`
  : 'This request has expired or has already been handled.';

await telegramRequest('answerCallbackQuery', {
  callback_query_id: callback.id,
  text: message,
  show_alert: true,
});

return res.sendStatus(200);
  } catch (error) {
console.error(‘Telegram webhook error:’, error.message);
return res.sendStatus(500);
}
});

export default router;
