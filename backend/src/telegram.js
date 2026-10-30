const TELEGRAM_API = 'https://api.telegram.org';

export async function sendTelegramMessage(text, replyMarkup = undefined) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    throw new Error('Telegram environment variables are missing.');
  }

  const response = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      reply_markup: replyMarkup,
    }),
  });

  const result = await response.json();

  if (!result.ok) {
    throw new Error(`Telegram error: ${result.description}`);
  }

  return result.result;
}
