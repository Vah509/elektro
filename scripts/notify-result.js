// scripts/notify-result.js
// Останній крок деплою: повідомляє в Telegram результат ПІСЛЯ git push.
// Запуск: node scripts/notify-result.js success|failure|cancelled

import fs from 'node:fs';
import { sendTelegramMessage } from './lib/send-telegram.js';

const PENDING = '/tmp/em-success-message.txt'; // білд пройшов, чекаємо push
const REPORTED = '/tmp/em-error-reported';     // 🔴 вже надіслано

const status = process.argv[2];
const built = fs.existsSync(PENDING);

if (status === 'success') {
  if (built) await sendTelegramMessage(fs.readFileSync(PENDING, 'utf8'));
} else if (built) {
  await sendTelegramMessage(
    '🔴 **Не вдалося зберегти зміни (git push)**\nСайт не змінено. Перевірте, чи лишився ZIP в ai-updates, видаліть його і залийте знову.',
  );
} else if (!fs.existsSync(REPORTED)) {
  await sendTelegramMessage('🔴 **Деплой не виконано** (помилка до збірки). Деталі — в GitHub Actions.');
}
