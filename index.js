// kerakli modullarni chaqiramiz
const TelegramBot = require('node-telegram-bot-api');
const OpenAI = require('openai');

// 🔑 Tokenlarni bu yerga yozing
const TELEGRAM_TOKEN = '';  //father bot
const OPENAI_API_KEY = '';  //gpt api 

// Telegram botni ishga tushiramiz
const bot = new TelegramBot(TELEGRAM_TOKEN, { polling: true });

// OpenAI mijozini sozlaymiz
const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

// /start komandasi
bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;
  bot.sendMessage(
    chatId,
    `Salom, ${msg.from.first_name}! 👋  
Men ChatGPT asosida ishlaydigan botman.  
Menga istalgan savolni yozing! 🤖`
  );
});

// Foydalanuvchi yuborgan har bir xabarni tinglaymiz
bot.on('message', async (msg) => {
  const chatId = msg.chat.id;
  const text = msg.text;

  // /start komandasi uchun javob qaytarmaymiz
  if (text.startsWith('/start')) return;

  // Foydalanuvchiga kutish xabari
  await bot.sendMessage(chatId, "⏳ Javob tayyorlanmoqda...");

  try {
    // ChatGPT modeliga so‘rov yuboramiz
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // yoki gpt-4-turbo
      messages: [{ role: "user", content: text }],
    });

    // Javobni olish
    const reply = completion.choices[0].message.content;

    // Foydalanuvchiga javobni yuborish
    await bot.sendMessage(chatId, reply);
  } catch (err) {
    console.error("Xatolik:", err);
    await bot.sendMessage(chatId, "❌ Xatolik yuz berdi, keyinroq urinib ko‘ring.");
  }
});