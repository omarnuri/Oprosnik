export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).end();

  const TELEGRAM_TOKEN = '8606440423:AAGwNG6DY-xL824CAGbDGZLvZht33vBtnI8';
  const CHAT_ID = '8077370256';

  const data = req.body;

  const message = `✦ НОВАЯ АНКЕТА ✦

👤 ${data.firstName} ${data.lastName}
💬 Обращение: ${data.address}
📊 Уровень: ${data.level}
🎯 Для чего: ${data.situations}
📅 Занятий в неделю: ${data.freq}
⏰ Время: ${data.time}
🗓 Дни: ${data.days}
🏆 Цель: ${data.goal}
⏳ Срок: ${data.term}
🌍 Языки: ${data.languages}
📚 Опыт: ${data.experience}`;

  await fetch(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: CHAT_ID, text: message }),
  });

  res.status(200).json({ success: true });
}
