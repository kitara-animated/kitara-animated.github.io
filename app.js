(() => {
  "use strict";
  const S = window.SITE;
  const tg = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData ? window.Telegram.WebApp : null;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const user = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;

  /* ---------- Telegram ---------- */
  const can = (v) => tg && tg.isVersionAtLeast && tg.isVersionAtLeast(v);
  if (tg) {
    document.documentElement.classList.add("in-telegram");
    tg.ready();
    tg.expand();
    try { if (can("6.1")) { tg.setHeaderColor("#0b0a14"); tg.setBackgroundColor("#0b0a14"); } } catch (e) {}
    try { if (can("7.10")) tg.setBottomBarColor("#0b0a14"); } catch (e) {}
    try { if (can("7.7")) tg.disableVerticalSwipes(); } catch (e) {}
  }
  const haptic = (kind = "light") => {
    try {
      if (!can("6.1")) return;
      if (kind === "ok") tg.HapticFeedback.notificationOccurred("success");
      else if (kind === "select") tg.HapticFeedback.selectionChanged();
      else tg.HapticFeedback.impactOccurred(kind);
    } catch (e) {}
  };

  // Ссылки в Telegram открываем средствами Telegram: так мини-приложение закрывается и открывается нужный чат.
  const openTg = (url) => {
    haptic();
    if (tg) tg.openTelegramLink(url);
    else window.open(url, "_blank", "noopener");
  };
  const openBot = (payload) => openTg(`https://t.me/${S.bot}${payload ? `?start=${encodeURIComponent(payload)}` : ""}`);

  const toast = (text) => {
    const t = $("[data-toast]");
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 1800);
  };
  const copy = async (text, msg = "Скопировано") => {
    try { await navigator.clipboard.writeText(text); }
    catch (e) {
      const ta = Object.assign(document.createElement("textarea"), { value: text });
      document.body.append(ta); ta.select(); document.execCommand("copy"); ta.remove();
    }
    haptic("ok");
    toast(msg);
  };

  /* ---------- Хранилище прогресса: облако Telegram, иначе браузер ---------- */
  const store = {
    get(key) {
      return new Promise((res) => {
        if (can("6.9")) tg.CloudStorage.getItem(key, (err, v) => res(err ? null : v || null));
        else res(localStorage.getItem(key));
      });
    },
    set(key, value) {
      if (can("6.9")) tg.CloudStorage.setItem(key, value);
      else localStorage.setItem(key, value);
    },
  };
  let done = new Set();

  /* ---------- Пользователь ---------- */
  function fillUser() {
    const name = user ? user.first_name : null;
    $$("[data-user-name]").forEach((el, i) => { el.textContent = name || (i === 0 ? "друг" : "Гость"); });
    if (user && user.username) $("[data-user-handle]").textContent = "@" + user.username;
    const letter = (name || "K").trim().charAt(0).toUpperCase();
    $$("[data-user-photo]").forEach((el) => {
      el.textContent = letter;
      if (user && user.photo_url) {
        el.style.backgroundImage = `url("${user.photo_url.replace(/"/g, "")}")`;
        el.classList.add("has-photo");
      }
    });
  }

  /* ---------- Рендер контента ---------- */
  function renderStatic() {
    $$("[data-mascot]").forEach((el) => el.append($("#mascot").content.cloneNode(true)));

    $$("[data-price-main]").forEach((el) => (el.textContent = S.price.main));
    $("[data-toc]").innerHTML = S.toc.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join("");

    $("[data-free-steps]").innerHTML = S.freeSteps.map((s, i) => `
      <article class="step" data-step="${esc(s.id)}">
        <button class="step-head" data-step-toggle>
          <span class="step-num">${i + 1}</span>
          <div><h3>${esc(s.title)}</h3><span class="tag">${esc(s.tag)}</span></div>
          <span class="chev">⌄</span>
        </button>
        <div class="step-body"><div>
          <p class="muted">${esc(s.text)}</p>
          <div class="prompt">${esc(s.prompt)}</div>
          <p class="done-note">✓ Готово, если: ${esc(s.done)}</p>
          <div class="step-actions">
            <button class="btn btn-soft" data-copy="${esc(s.prompt)}">Скопировать промпт</button>
            <button class="btn btn-ghost" data-step-done>Отметить готовым</button>
          </div>
        </div></div>
      </article>`).join("");

    $("[data-locked-steps]").innerHTML = S.lockedSteps.map((s) => `
      <div class="lock"><span class="ico"><svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.5v2"/></svg></span><div><b>${esc(s.title)}</b><p>${esc(s.text)}</p></div></div>`).join("");

    $("[data-inside]").innerHTML = S.inside.map((t) => `<li>${esc(t)}</li>`).join("");
    $("[data-for-you]").innerHTML = S.forYou.map((t) => `<li>${esc(t)}</li>`).join("");
    $("[data-not-for-you]").innerHTML = S.notForYou.map((t) => `<li>${esc(t)}</li>`).join("");
    $("[data-faq]").innerHTML = S.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

  }

  /* ---------- Стили ---------- */
  const ST = window.STYLES || { tabs: [], total: 0 };
  const LOCK_SVG = `<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.5v2"/></svg>`;
  const TAB_NOTE = {
    img: "ChatGPT рисует кадры, Claude оживляет их кодом. Нужны Claude и ChatGPT.",
    "3d": "Claude строит сцену и героев в 3D кодом. Хватит одной подписки Claude.",
    "2d": "Claude рисует плоскую векторную графику кодом. Хватит одной подписки Claude.",
  };
  let styleTab = ST.tabs[0] ? ST.tabs[0].key : "";

  function renderStyles() {
    if (!ST.tabs.length) return;
    $("[data-style-total]").textContent = ST.total;
    $("[data-style-tabs]").innerHTML = ST.tabs.map((t) =>
      `<button class="${t.key === styleTab ? "on" : ""}" data-style-tab="${esc(t.key)}">${esc(t.label)} <small>${t.count}</small></button>`).join("");
    const tab = ST.tabs.find((t) => t.key === styleTab);
    $("[data-style-note]").textContent = TAB_NOTE[tab.key] || "";
    $("[data-style-grid]").innerHTML = tab.items.map((s) => s.free ? `
      <a class="style-card" href="#/style/${esc(s.id)}">
        <div class="style-img"><img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy">
          <span class="chip">${s.checked ? "Проверен в ролике" : "Бесплатно"}</span></div>
        <b>${esc(s.name)}</b>
      </a>` : `
      <button class="style-card locked-style" data-buy="main">
        <div class="style-img"><img src="${esc(s.img)}" alt="" loading="lazy"><span class="style-lock">${LOCK_SVG}</span></div>
        <b>${esc(s.name)}</b>
      </button>`).join("");
  }

  const findStyle = (id) => {
    for (const t of ST.tabs) for (const s of t.items) if (s.id === id && s.free) return [s, t];
    return [];
  };
  const list = (title, items) => items && items.length
    ? `<h3>${title}</h3><ul class="style-list">${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "";

  function renderStyle(id) {
    const [s, t] = findStyle(id);
    const box = $("[data-style-page]");
    if (!s) { box.innerHTML = `<a class="back" href="#/styles">← Все стили</a><p class="muted">Этот стиль открывается в полном гайде.</p>`; return; }
    box.innerHTML = `
      <article class="style-page">
        <a class="back" href="#/styles">← Все стили</a>
        <div class="style-hero"><img src="${esc(s.img)}" alt="${esc(s.name)}"></div>
        <span class="eyebrow">${esc(t.label)}</span>
        <h1>${esc(s.name)}</h1>
        <p class="style-desc">${esc(s.desc)}</p>
        <div class="facts">
          <div><b>${esc(t.label)}</b><span>способ сборки</span></div>
          <div><b>${esc(s.needs)}</b><span>что нужно</span></div>
          <div><b>${s.checked ? "Проверен" : "Новый"}</b><span>${s.checked ? "собран целый ролик" : "карточка стиля"}</span></div>
        </div>
        <h3>Файл style.md</h3>
        <p class="muted small">Готовый файл стиля для папки проекта. Скопируй и сохрани как style.md рядом с hero.md. В квадратных скобках — то, что стоит поменять под себя.</p>
        <div class="prompt style-md">${esc(s.styleMd)}</div>
        <button class="btn btn-soft wide" data-copy="${esc(s.styleMd)}">Скопировать style.md</button>
        ${s.sample ? `<h3>Образец стиля</h3><p class="muted small">Отправь в ChatGPT вместе с style.md до листа героя — получишь два образца, по ним рисуется всё остальное.</p>
          <div class="prompt">${esc(s.sample)}</div><button class="btn btn-soft wide" data-copy="${esc(s.sample)}">Скопировать</button>` : ""}
        ${list("Как двигается", s.move)}
        ${list("Субтитры и графика", s.subs)}
        ${list("За чем следить", s.watch)}
        ${s.change ? `<div class="style-tip"><b>Сделай стиль своим</b><p>${esc(s.change)}</p></div>` : ""}
        <a class="btn btn-ghost wide" href="#/free">Начать бесплатные шаги</a>
        <button class="btn btn-primary wide" data-buy="main">Все ${ST.total} стилей — в полном гайде</button>
      </article>`;
  }

  /* ---------- Прогресс бесплатных шагов ---------- */
  function paintProgress() {
    const total = S.freeSteps.length;
    const n = S.freeSteps.filter((s) => done.has(s.id)).length;
    const pct = Math.round((n / total) * 100);
    $("[data-progress] i").style.width = pct + "%";
    $("[data-progress] span").textContent = pct + "%";
    $$("[data-step]").forEach((el) => {
      const on = done.has(el.dataset.step);
      el.classList.toggle("done", on);
      $("[data-step-done]", el).textContent = on ? "Готово ✓" : "Отметить готовым";
    });
    $("[data-ring] .ring-val").style.strokeDashoffset = String(100.5 * (1 - n / total));
    $("[data-ring] b").textContent = `${n}/${total}`;
    $("[data-ring-text]").textContent = n === total ? "Все шаги пройдены — пора оживлять кадры" : `Пройдено ${n} из ${total}`;
  }

  /* ---------- Квиз ---------- */
  let quiz = { i: 0, score: {} };
  function openQuiz() {
    quiz = { i: 0, score: {} };
    $("[data-quiz]").hidden = false;
    haptic();
    paintQuiz();
  }
  function closeQuiz() { $("[data-quiz]").hidden = true; }
  function paintQuiz() {
    const body = $("[data-quiz-body]");
    if (quiz.i < S.quiz.length) {
      const q = S.quiz[quiz.i];
      body.innerHTML = `
        <div class="quiz-dots">${S.quiz.map((_, k) => `<i class="${k <= quiz.i ? "on" : ""}"></i>`).join("")}</div>
        <div class="quiz-q">${esc(q.q)}</div>
        <div class="quiz-a">${q.a.map(([t], k) => `<button data-answer="${k}">${esc(t)}</button>`).join("")}</div>`;
      return;
    }
    const best = Object.entries(quiz.score).sort((a, b) => b[1] - a[1])[0];
    const r = S.quizResults[best ? best[0] : "img"];
    haptic("ok");
    body.innerHTML = `
      <div class="quiz-result">
        <span class="chip">Тебе подойдёт</span>
        <h3>${esc(r.title)}</h3>
        <p class="muted">${esc(r.text)}</p>
        <p class="small"><b>Понадобится:</b> ${esc(r.need)}</p>
        <a class="btn btn-primary wide" href="#/free" data-quiz-close>Начать бесплатно</a>
        <a class="btn btn-ghost wide" href="#/guide" data-quiz-close>Что в полном гайде</a>
      </div>`;
  }

  /* ---------- Реферальная ссылка ---------- */
  const refLink = `https://t.me/${S.bot}?start=${user ? "ref_" + user.id : "site"}`;

  /* ---------- Навигация ---------- */
  const TABS = ["home", "free", "styles", "guide", "profile"];
  const PARENT = { style: "styles" };
  let current = "";

  function route() {
    const [name = "home", arg] = location.hash.replace(/^#\/?/, "").split("/");
    const view = $(`[data-view="${name}"]`) ? name : "home";
    if (view === "style") renderStyle(arg);
    if (view === "styles" && arg && ST.tabs.some((t) => t.key === arg)) { styleTab = arg; renderStyles(); }
    if (view !== current) {
      $$(".view").forEach((v) => v.classList.toggle("active", v.dataset.view === view));
      window.scrollTo(0, 0);
      current = view;
      haptic("select");
      observeReveal();
    }
    const tab = PARENT[view] || view;
    $$("[data-tab]").forEach((a) => a.classList.toggle("on", a.dataset.tab === tab));

    // Кнопка «Назад» Telegram на вложенных страницах
    if (can("6.1")) {
      if (PARENT[view]) tg.BackButton.show(); else tg.BackButton.hide();
    }
    // Главная кнопка Telegram «Купить» на продающей вкладке
    if (tg) {
      if (view === "guide") {
        tg.MainButton.setParams({ text: `Купить гайд — ${S.price.main}`, is_visible: true });
      } else tg.MainButton.hide();
    }
    stickyCheck();
  }
  if (can("6.1")) tg.BackButton.onClick(() => { location.hash = "#/" + (PARENT[current] || "home"); });
  if (tg) tg.MainButton.onClick(() => openBot("buy"));

  // Липкая кнопка «Купить» вне Telegram: на вкладке «Гайд» после первого экрана
  function stickyCheck() {
    const show = !tg && current === "guide" && window.scrollY > 320;
    $("[data-sticky-buy]").classList.toggle("show", show);
  }
  window.addEventListener("scroll", stickyCheck, { passive: true });

  /* ---------- Анимации появления ---------- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 })
    : null;
  function observeReveal() {
    $$(".view.active .reveal:not(.in)").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
  }

  /* ---------- Субтитры в демо ---------- */
  function runSubs() {
    const words = ["Привет!", "Это", "мультик", "про", "тебя", "сделан", "с Claude"];
    let i = 0;
    const box = $("[data-subs]");
    if (!box) return;
    setInterval(() => {
      i = (i + 1) % words.length;
      box.innerHTML = `<span>${esc(words[i])}</span>`;
    }, 700);
  }

  /* ---------- Слайдер до/после ---------- */
  function initBA() {
    const ba = $("[data-ba]");
    const input = $("input", ba);
    const set = () => ba.style.setProperty("--pos", input.value + "%");
    input.addEventListener("input", () => { set(); if (Number(input.value) % 10 === 0) haptic("select"); });
    set();
  }

  /* ---------- Клики ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target.closest("button, a");
    if (!t) return;

    if (t.dataset.styleTab) {
      styleTab = t.dataset.styleTab;
      renderStyles();
      haptic("select");
    } else if (t.matches("[data-step-toggle]")) {
      const step = t.closest(".step");
      step.classList.toggle("open");
      haptic("select");
    } else if (t.matches("[data-step-done]")) {
      const id = t.closest(".step").dataset.step;
      done.has(id) ? done.delete(id) : done.add(id);
      store.set("free_done", [...done].join(","));
      haptic(done.has(id) ? "ok" : "light");
      paintProgress();
    } else if (t.dataset.copy) {
      copy(t.dataset.copy, "Промпт скопирован");
      haptic("select");
    } else if (t.dataset.buy) {
      openBot(t.dataset.buy === "pro" ? "buy_pro" : "buy");
    } else if (t.dataset.bot) {
      openBot(t.dataset.bot);
    } else if (t.dataset.link) {
      e.preventDefault();
      openTg(S[t.dataset.link]);
    } else if (t.dataset.ext) {
      e.preventDefault();
      if (tg) tg.openLink(t.dataset.ext); else window.open(t.dataset.ext, "_blank", "noopener");
    } else if (t.matches("[data-quiz-open]")) {
      openQuiz();
    } else if (t.dataset.answer !== undefined) {
      const add = S.quiz[quiz.i].a[Number(t.dataset.answer)][1];
      Object.entries(add).forEach(([k, v]) => (quiz.score[k] = (quiz.score[k] || 0) + v));
      quiz.i += 1;
      haptic("select");
      paintQuiz();
    } else if (t.matches("[data-ref-copy]")) {
      copy(refLink, "Ссылка скопирована");
    } else if (t.matches("[data-ref-share]")) {
      const text = "Делаю мультики для Reels с Claude — попробуй, первые шаги бесплатно";
      openTg(`https://t.me/share/url?url=${encodeURIComponent(refLink)}&text=${encodeURIComponent(text)}`);
    }
    if (t.matches("[data-quiz-close]")) closeQuiz();
  });
  $(".sheet-backdrop").addEventListener("click", closeQuiz);

  /* ---------- Старт ---------- */
  renderStatic();
  renderStyles();
  fillUser();
  initBA();
  runSubs();
  window.addEventListener("hashchange", route);
  route();
  store.get("free_done").then((v) => {
    done = new Set((v || "").split(",").filter(Boolean));
    paintProgress();
  });
})();
