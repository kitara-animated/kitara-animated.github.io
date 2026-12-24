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
      demo: "media/demo-ru",                 // демо-ролик на главной (.mp4 и обложка .jpg), субтитры на этом языке
      avatar: "media/kitara-avatar.jpg?v=3", // аватарка в блоке «Обо мне» (у Liara и Kitara разные герои)
      ba: { before: "media/ba-before.jpg?v=2", after: "media/ba-after.mp4?v=2" },  // слайдер «до/после»
      invite: "https://t.me/+81kCkOCh9d44Y2Qy",  // ссылка-приглашение в группу для сайта (своя, чтобы видеть, кто пришёл с сайта)
    },
    uk: {
      bot: "kitara_ai_animation_bot",
      demo: "media/demo-uk",
      avatar: "media/avatar-uk.jpg",
      ba: { before: "media/ba-before-uk.jpg", after: "media/ba-after-uk.mp4" },
      invite: "https://t.me/+eJgAy5X1ScpjOGFi",
    },
    en: {                                    // пока как у украинской версии, потом будут свои
      bot: "kitara_ai_animation_bot",
      demo: "media/demo-uk",
      avatar: "media/avatar-uk.jpg",
      ba: { before: "media/ba-before-uk.jpg", after: "media/ba-after-uk.mp4" },
      invite: "https://t.me/+eJgAy5X1ScpjOGFi",
    },
  },

  // Тексты на каждом языке лежат в lang/<язык>.js и попадают сюда.
  content: {},
};
