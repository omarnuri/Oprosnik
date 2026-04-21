// Netlify Function: получает данные анкеты и отправляет в Telegram

const TELEGRAM_TOKEN = '8606440423:AAGwNG6DY-xL824CAGbDGZLvZht33vBtnI8';
const CHAT_ID = '8077370256';

exports.handler = async (event) => {
  // Разрешаем CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const data = JSON.parse(event.body);

    const message = `✦ НОВАЯ АНКЕТА УЧЕНИКА ✦

👤 ${data.firstName} ${data.lastName}
💬 Обращение: ${data.address}
📊 Уровень: ${data.level}
🎯 Для чего нужен: ${data.situations}
📅 Занятий в неделю: ${data.freq}
⏰ Удобное время: ${data.time}
🗓 Удобные дни: ${data.days}
🏆 Цель: ${data.goal}
⏳ Срок: ${data.term}
🌍 Знает языки: ${data.languages}
📚 Опыт обучения: ${data.experience}

✓ Согласна с условиями: 400₺/занятие, первое бесплатно, оплата помесячно`;

    const telegramUrl = `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`;
    
    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return {
        statusCode: 500,
        headers,
        body: JSON.stringify({ error: 'Telegram error', details: err }),
      };
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ success: true }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
