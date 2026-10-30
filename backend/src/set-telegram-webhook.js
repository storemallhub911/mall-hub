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

console.log('Telegram webhook registered successfully.');
