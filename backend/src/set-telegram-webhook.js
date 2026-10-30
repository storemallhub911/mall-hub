const token = process.env.TELEGRAM_BOT_TOKEN;
const secret = process.env.TELEGRAM_WEBHOOK_SECRET;

if (!token || !secret) {
  throw new Error('Telegram environment variables are missing.');
}

const response = await fetch(
  `https://api.telegram.org/bot${token}/setWebhook`,
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      url: 'https://api.mallhubstore.com/api/telegram/webhook',
      secret_token: secret,
    }),
  }
);

const result = await response.json();

if (!result.ok) {
  throw new Error(result.description);
}

const infoResponse = await fetch(
  `https://api.telegram.org/bot${token}/getWebhookInfo`
);

const info = await infoResponse.json();

if (!info.ok) {
  throw new Error(info.description);
}

console.log('Webhook URL:', info.result.url);
console.log('Pending updates:', info.result.pending_update_count);
console.log('Last delivery error:', info.result.last_error_message || 'None');
console.log('Last delivery error date:', info.result.last_error_date || 'None');
