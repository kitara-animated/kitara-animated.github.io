/* Настройки сайта. Правь здесь, вёрстку трогать не нужно.

   Как устроено:
   • Наверху — общие настройки, одинаковые для всех языков.
   • В byLang — то, что отличается на конкретном языке (?lang=ru|uk|en).
     Что указано там, заменяет общее значение. Чего там нет, берётся из общего.
     Например, чтобы сделать на украинском другую цену, допиши в uk: price: { main: "$19" }.
   • Тексты на каждом языке лежат в lang/<язык>.js. */

window.SITE = {
  // ---------- Общее для всех языков ----------
  dm: "https://t.me/kitara_dm",              // личка, «Написать …»
  price: {
    main: "$22",                             // цена гайда
  },

  // ---------- Отличия по языкам ----------
  byLang: {
    ru: {
      bot: "liara_claude_bot",               // username бота без @
      channel: "https://t.me/+81kCkOCh9d44Y2Qy",
      group: "https://t.me/+81kCkOCh9d44Y2Qy",
    },
    uk: {
      bot: "kitara_ai_animation_bot",
      channel: "https://t.me/+eJgAy5X1ScpjOGFi",
      group: "https://t.me/+eJgAy5X1ScpjOGFi",
    },
    en: {                                    // пока как у украинской версии, потом будут свои
      bot: "kitara_ai_animation_bot",
      channel: "https://t.me/+eJgAy5X1ScpjOGFi",
      group: "https://t.me/+eJgAy5X1ScpjOGFi",
    },
  },

  // Тексты на каждом языке лежат в lang/<язык>.js и попадают сюда.
  content: {},
};
