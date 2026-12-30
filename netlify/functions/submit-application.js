
exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
  };

  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ message: "Method not allowed" }),
    };
  }

  try {
    const data = JSON.parse(event.body || "{}");

    const name = String(data.name || "").trim();
    const age = String(data.age || "").trim();
    const level = String(data.level || "").trim();
    const contact = String(data.contact || "").trim();
    const format = String(data.format || "").trim();

    if (!name || !age || !contact) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          message: "Заповніть обов'язкові поля.",
        }),
      };
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      console.error("Missing Telegram environment variables");
      throw new Error("Telegram configuration is missing");
    }

    const message = [
      "🌟 НОВА ЗАЯВКА — ALORA",
      "",
      `👤 Ім'я: ${name}`,
      `🎂 Вік дитини: ${age}`,
      `📚 Рівень англійської: ${level || "Не вказано"}`,
      `💬 Контакт: ${contact}`,
      `📝 Формат: ${format || "Не вказано"}`,
      "",
      `📩 Дата: ${new Date().toLocaleString("uk-UA", {
        timeZone: "Europe/Kyiv",
      })}`,
    ].join("\n");

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.ok) {
      console.error("Telegram API error:", {
        status: response.status,
        description: result.description || "Unknown error",
      });

      throw new Error("Telegram delivery failed");
    }

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        message: "Заявку успішно надіслано!",
      }),
    };

  } catch (error) {
    console.error("Application submission error:", error.message);

    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        message: "Не вдалося надіслати заявку. Спробуйте ще раз.",
      }),
    };
  }
};
