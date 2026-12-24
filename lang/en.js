/* English site texts. Terms follow guide/en. */
SITE.content.en = {
  // Interface labels. {n}, {t}, {p} are filled in by code.
  ui: {
    title: "Kitara — cartoons for Reels with Claude",
    langAria: "Language",
    hello: "Hi,", friend: "friend", guest: "Guest", pillFree: "Free →",
    eyebrow: "Cartoons for Reels with Claude",
    h1: "Make a cartoon where the&nbsp;main hero is <span class=\"grad\">you</span>",
    lead: "No filming, no camera, no editor. AI draws the frames, Claude brings them to life with code, and you give edits in plain words.",
    phoneAria: "Demo: cartoon Kitara and Claude",
    ctaFree: "Start for free", ctaGuide: "Full guide",
    marquee: ["mouth synced to voice", "blinking", "word-by-word subtitles", "camera and push-ins", "living light", "1080×1920 render"],
    baTitle: "From a picture to a living video",
    baText: "Drag the slider: on the left, a frame from the AI; on the right, the same frame after Claude.",
    baBeforeAlt: "A frame from the AI", baBefore: "Picture", baAfter: "Living frame", baAria: "Before and after comparison",
    howTitle: "How it works",
    flow: [
      ["Find a hit video", "Take a story that has already got lots of views and move it onto your own heroes."],
      ["Draw the hero and the frames", "From your photo: a cartoon you, a partner, a setting and frames for the lines."],
      ["Claude brings it to life", "Mouth synced to voice, blinking, camera, subtitles and a finished MP4 for Reels."],
    ],
    pathsTitle: "Three ways to build a video", recommend: "Recommended", pathGo: "See styles →",
    paths: [
      ["AI images + code", "The hero looks like you, a cinematic picture.", "Claude + ChatGPT"],
      ["3D in code", "A toy world, the camera flies anywhere.", "Claude only"],
      ["2D in code", "Flat hand-drawn graphics, the style stays consistent.", "Claude only"],
    ],
    quizOpen: "Not sure which to pick? Take a 30-second quiz",
    aboutAlt: "Kitara as a cartoon", aboutEyebrow: "About me", aboutTitle: "Hi, I'm Kitara",
    aboutText: "I edit AI videos and teach people to make them with Claude, from an idea to a finished Instagram post. I'm also building my own content factory.",
    finalTitle: "Start with the free steps", finalText: "You can make the first frames right on your phone.", finalBtn: "Open the free steps",

    freeEyebrow: "Free", freeTitle: "Your first frames",
    freeText: "Mark the steps you finish: your progress is saved in your Telegram.",
    freeQuiz: "Which build method suits you? Quiz",
    lockedEyebrow: "In the full guide", lockedTitle: "The frames are ready. Now bring them to life",
    lockedText: "For now these are pictures: nobody talks, no mouth moves. They become a video in the paid part, the hardest one, and that's exactly what the guide covers.",
    openAll: "Unlock everything —",
    helpTitle: "Stuck?", helpText: "Join the group. You'll find like-minded people and help there",

    stylesEyebrow: "Styles", stylesTitle: "Choose how your cartoon will look",
    stylesText: "Each style is a ready card: text for the AI, how to move the heroes, subtitles and the easy mistakes. Three styles in each method are free.",
    moreEyebrow: "In the full guide", moreTitle: "All {n} styles",
    moreText: "Every card comes with the style text, motion, subtitles and pitfalls.",
    moreBtn: "Unlock all styles —",

    guideEyebrow: "Full guide", guideTitle: "Bring the frames to life and build a Reel",
    guideText: "Everything you need to go from an idea to a finished MP4 on your own, without programming.",
    insideTitle: "What's inside", forYouTitle: "For you if", notForYouTitle: "Not for you if", tocTitle: "How the guide is built",
    buyEyebrow: "Full guide", once: "pay once",
    buyNote: "Payment and files are in the bot. The guide stays with you forever, and you can make as many videos with it as you like. Service subscriptions are paid separately.",
    buyBtn: "Buy in the bot", faqTitle: "FAQ", faqBot: "All questions in the bot",

    handleHint: "name and photo from Telegram", ringTitle: "Free steps", continue: "Continue →",
    mFiles: "My purchases and files", mFilesSub: "The guide and files arrive in the bot",
    mGroup: "Group", mGroupSub: "Questions, members' work",
    mChannel: "Channel", mChannelSub: "New videos and breakdowns",
    mDm: "Message Kitara", mDmSub: "Private chat",
    oneTime: "one-time payment", buyGuide: "Buy the guide",
    tabs: ["Home", "Free", "Styles", "Guide", "Profile"], tabsAria: "Sections",
    quizAria: "Quiz: which build method suits you",

    copied: "Copied", promptCopied: "Prompt copied",
    copyPrompt: "Copy prompt", markDone: "Mark as done", doneMark: "Done ✓", doneIf: "✓ Done when:",
    tabNote: {
      img: "ChatGPT draws the frames, Claude brings them to life with code. You need Claude and ChatGPT.",
      "3d": "Claude builds the scene and the heroes in 3D with code. A Claude subscription is enough.",
      "2d": "Claude draws flat vector graphics with code. A Claude subscription is enough.",
    },
    chipChecked: "Tested in a video", chipFree: "Free",
    allStyles: "← All styles", lockedStyle: "This style unlocks in the full guide.",
    factMethod: "build method", factNeeds: "what you need",
    factChecked: "Tested", factCheckedSub: "a full video was built", factNew: "New", factNewSub: "style card",
    styleMdTitle: "The style.md file",
    styleMdNote: "A ready style file for your project folder. Copy it and save it as style.md next to hero.md. The parts in square brackets are worth changing to suit you.",
    copyStyleMd: "Copy style.md",
    sampleTitle: "Style sample",
    sampleNote: "Send it to ChatGPT together with style.md before the hero sheet: you'll get two samples, and everything else is drawn from them.",
    copy: "Copy",
    moveTitle: "How it moves", subsTitle: "Subtitles and graphics", watchTitle: "What to watch for", ownTitle: "Make the style your own",
    startFree: "Start the free steps", allInGuide: "All {n} styles are in the full guide",
    ringAll: "All steps done: time to bring the frames to life", ringN: "{n} of {t} done",
    quizFits: "Your match", quizNeed: "You'll need:", quizStart: "Start for free", quizGuide: "What's in the full guide",
    mainButton: "Buy the guide — {p}",
  },

  // Free steps. prompt is the text for the "Copy" button.
  freeSteps: [
    {
      id: "heroes", title: "Come up with two heroes", tag: "10 minutes",
      text: "Our format is a conversation between two heroes. The first is you or your character, the second is a partner: an animal, a robot or an object from your topic. Use only your own characters: viewers will start to recognize them, and other people's characters carry risks.",
      prompt: "Help me come up with two characters for a series of cartoons for Reels. Video topic: [write the topic]. The first hero is me. If I attached a photo, describe my appearance from it in words: facial features, hairstyle, beard or glasses, skin tone. Then ask me about clothes, personality and favorite colors. The second hero is a partner for the dialogue: an animal, a robot, a person or an object from my topic. Ask questions one at a time and offer 3–4 options at each step: role in the conversation, silhouette and one or two recognizable details, face (the partner will have no mouth, code will draw it in), two or three colors that differ from mine, how he moves, a name. Don't use well-known characters or other people's brands. At the end, put together a description of both heroes that stays true in any drawing style.",
      done: "The descriptions of both heroes are ready and you've approved them.",
    },
    {
      id: "style", title: "Choose your style", tag: "on your phone",
      text: "Technique, palette, setting and time of day: this is how viewers recognize your videos. You choose the look and get two style samples, and ChatGPT will draw everything else from them.",
      prompt: "Help me choose the look of my cartoon. My heroes: [paste the description from step 1]. Video topic: [topic]. Discuss with me one at a time: the technique (for example, watercolor fairy tale, retro comic, felt puppets, cassette-era anime, 3D cartoon, pixel), the palette, three colors and one accent, together with the time of day, and a setting connected to the topic. Offer 4–5 options at each step. Then write a short style text for generation: technique, line, colors, light; no text or logos. After my \"ok\", draw two samples strictly following this text: a neutral object from my topic and, separately, a second object. Vertical 9:16, no people and no text.",
      done: "You have the style text and two sample images you like.",
    },
    {
      id: "sheets", title: "Hero sheets", tag: "on your phone",
      text: "Each hero is drawn from three sides: front, three-quarter and profile. These sheets are used later to check the appearance in every frame. For yourself, attach a good photo: an open face, even light, no dark glasses.",
      prompt: "Attached are my photo and two style samples. Draw a horizontal 16:9 sheet on a plain warm-gray background: three images of ONE character in a row, full height: front, three-quarter and profile. From the photo, carry over only the features of my appearance: face, hairstyle, beard or glasses, skin tone. Clothes: [from the hero description]. The style exactly as in the samples and following the text: [paste the style text]. No text or labels.\n\nThen in a separate message: Draw the same kind of sheet for the second character: [partner description]. The same background and style, my sheet is attached as an example. A face WITHOUT a mouth: we'll draw it in with code. No text.\n\nIf you don't recognize yourself, fix one thing at a time: \"Change only …, keep everything else as it is\".",
      done: "You recognize yourself on the sheet, and both heroes are in the same style. Save them as hero-sheet.png and partner-sheet.png.",
    },
    {
      id: "set", title: "Setting and wide shot", tag: "on your phone",
      text: "First you draw the empty setting, then you place both heroes in it. This wide shot becomes the reference for light and palette in all the following frames.",
      prompt: "Draw a vertical 9:16 setting: [describe the location from step 2]. No people or characters. The style as in the attached samples and following the text: [paste the style text]. Time of day and light: [from the style]. No text.\n\nAfter my \"ok\": Draw a vertical 9:16 wide shot. Repeat the surroundings from the location picture exactly, and the heroes from their sheets (attached). [Where the heroes are: for example, sitting at a table / standing side by side]. Show both of them in full and leave a little room at the edges. No text.",
      done: "You have an empty location and a wide shot, and the heroes look like their sheets. Save them as set.png and shot-1.png.",
    },
  ],
  lockedSteps: [
    { title: "Setting up Claude Code", text: "Claude on Mac or Windows, the factory rules, the skill and a test render." },
    { title: "A script from a viral video", text: "Breaking down the reference, translating the lines and a scene plan for your heroes and setting." },
    { title: "Voice", text: "The original audio, a voiceover in ElevenLabs or MiniMax, and a clone of your voice from two minutes of recording." },
    { title: "Building with your method", text: "AI images, 3D or 2D in code: frames for the lines, a living face, poses and light." },
    { title: "Edits in plain words", text: "\"Camera closer\", \"he's angry here\": Claude reworks it shot by shot." },
    { title: "Mouth, subtitles and music", text: "Mouth synced to voice, word-by-word subtitles and the final soundtrack." },
    { title: "Render and publishing", text: "Checking the draft, a 1080×1920 MP4 and the next episode in the same project." },
  ],

  inside: [
    "Step-by-step chapters: from setup to a finished MP4 for Reels",
    "Three build methods: AI images + code, 3D in code, 2D in code",
    "51 ready-made prompts in working order",
    "55 style cards, a hero sample and a skill for Claude Code",
    "The problems I ran into and how I solved them",
  ],

  // Guide contents for the "Guide" page (chapter titles from guide/en)
  toc: [
    ["00", "Your first video and choosing a build method"],
    ["01", "Setup"],
    ["02", "Your hero"],
    ["03", "Your style"],
    ["04", "A script from a viral video"],
    ["05", "Voice and the final plan"],
    ["06", "AI images + code motion"],
    ["07", "3D in code"],
    ["08", "2D in code"],
    ["09", "Edits and the remaining shots"],
    ["10", "Mouth, subtitles and music"],
    ["11", "Checking the full draft"],
    ["12", "Render and publishing"],
    ["13", "Full prompts"],
  ],

  forYou: [
    "you want to run Reels without filming yourself",
    "you're ready to spend an evening on your first video and give edits in words",
    "you're not a programmer: Claude writes the code",
  ],
  notForYou: [
    "you expect a video at the push of a button, with no edits of your own",
    "you need guaranteed views: nobody can give that",
    "you have no computer: bringing frames to life happens on it",
  ],

  faq: [
    ["I'm not a programmer. Can I do it?", "Yes, you don't need to program. Claude writes the code, and you copy ready-made prompts and answer in plain words. If something goes wrong, you send Claude the error text and it fixes it."],
    ["What else do I need and how much does it cost?", "A Mac or Windows computer and a Claude Pro subscription, about $20 a month. For the AI images method you'll want ChatGPT: you can draw the first frames in it by hand, and Plus ($20 a month) is needed if you want Claude to generate the frames. Your own voiceover is optional: ElevenLabs from $6 a month, or free with the audio of the original video. Subscriptions are paid separately."],
    ["How many videos can I make?", "As many as you like: only the Claude subscription limits hold you back. How much of them a video uses depends on its complexity: sometimes a weekly limit may not be enough even for one video. When the limit runs out, Claude saves where you stopped."],
    ["How long does a video take?", "AI generation + editing with Claude takes about 1 hour, a 3D or 2D video about 1.5 hours. But it all depends on the complexity and length. Your first video will take longer: setup adds time."],
    ["I have Windows. Will it work?", "It will: the guide has separate steps for Windows. I made my own videos on a Mac, so first build the test video from chapter 01: it shows that everything works on your computer."],
    ["What if I get stuck?", "First send Claude the error text: most often it fixes it itself. The guide has a table of common problems. If that doesn't help, ask in the group or message Kitara."],
  ],

  // Quiz "Which method suits you"
  quiz: [
    { q: "What kind of video do you want?", a: [
      ["The hero looks like me, a beautiful cinematic picture", { img: 2 }],
      ["A toy 3D world, the camera flies anywhere", { code3d: 2 }],
      ["Flat hand-drawn graphics", { code2d: 2 }],
    ]},
    { q: "Are you ready to draw frames in ChatGPT?", a: [
      ["Yes, I'm ready", { img: 1 }],
      ["No, I want to get by with just a Claude subscription", { code3d: 1, code2d: 1 }],
    ]},
    { q: "What matters more?", a: [
      ["The best possible picture quality", { img: 1 }],
      ["Camera freedom and the same style in every frame", { code3d: 1 }],
      ["Simplicity and speed", { code2d: 1 }],
    ]},
  ],
  quizResults: {
    img: { title: "AI images + code motion", text: "The AI draws the frames, Claude brings them to life with code. The richest picture and a hero who looks like you.", need: "Claude Pro + ChatGPT (Plus if you want Claude to generate on its own)" },
    code3d: { title: "3D in code", text: "Claude builds the scene from geometry. One subscription is enough, and the camera can go anywhere.", need: "Claude Pro only" },
    code2d: { title: "2D in code", text: "Vector drawings that Claude writes in code. One set for all scenes, so the style stays consistent.", need: "Claude Pro only" },
  },
};
