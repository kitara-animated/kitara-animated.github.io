(() => {
  "use strict";
  const BASE = window.SITE;
  let S = BASE;  // настройки текущего языка: общие + отличия из SITE.byLang[язык]
  const tg = window.Telegram && window.Telegram.WebApp && window.Telegram.WebApp.initData ? window.Telegram.WebApp : null;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const user = (tg && tg.initDataUnsafe && tg.initDataUnsafe.user) || null;

  /* ---------- Язык: ?lang=ru|en|uk, иначе прошлый выбор, иначе английский. Переключателя на сайте нет ---------- */
  const LANGS = ["en", "ru", "uk"];
  const pick = (v) => (LANGS.includes(v) ? v : null);
  const fromUrl = pick(new URLSearchParams(location.search).get("lang"));
  let saved = null;
  try { saved = pick(localStorage.getItem("lang")); } catch (e) {}
  let LANG = fromUrl || saved || "en";
  let C, U, ST;  // тексты, надписи интерфейса и стили текущего языка
  const fmt = (str, vars = {}) => String(str).replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : ""));
  const pathGet = (obj, path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), obj);
  function useLang(lang) {
    LANG = lang;
    const own = (BASE.byLang && BASE.byLang[LANG]) || {};
    S = { ...BASE, ...own };
    // Вложенные настройки (например price) дополняются, а не заменяются целиком
    for (const k of Object.keys(own)) {
      const a = BASE[k], b = own[k];
      if (a && b && typeof a === "object" && typeof b === "object" && !Array.isArray(a)) S[k] = { ...a, ...b };
    }
    C = S.content[LANG] || S.content.en;
    U = C.ui;
    const all = window.STYLES || {};
    ST = all[LANG] || all.en || { tabs: [], total: 0 };
    try { localStorage.setItem("lang", LANG); } catch (e) {}
    // Чтобы при обновлении страницы язык не вернулся к тому, что в ссылке
    const url = new URL(location.href);
    if (url.searchParams.get("lang") !== LANG) {
      url.searchParams.set("lang", LANG);
      history.replaceState(null, "", url);
    }
    document.documentElement.lang = LANG;
    document.title = U.title;
  }
  useLang(LANG);

  function applyI18n() {
    $$("[data-i18n]").forEach((el) => { const v = pathGet(U, el.dataset.i18n); if (v != null) el.textContent = v; });
    $$("[data-i18n-html]").forEach((el) => { const v = pathGet(U, el.dataset.i18nHtml); if (v != null) el.innerHTML = v; });
    $$("[data-i18n-alt]").forEach((el) => { const v = pathGet(U, el.dataset.i18nAlt); if (v != null) el.alt = v; });
    $$("[data-i18n-aria]").forEach((el) => { const v = pathGet(U, el.dataset.i18nAria); if (v != null) el.setAttribute("aria-label", v); });
    // Демо-ролик с субтитрами на языке страницы
    const demo = $(".phone-video");
    if (demo && S.demo) { demo.poster = S.demo + ".jpg"; demo.src = S.demo + ".mp4"; }
    if (S.avatar) $$(".avatar-img").forEach((el) => { el.src = S.avatar; });
    if (S.ba) {
      const bi = $(".ba-before img"), bv = $(".ba-after video");
      if (bi) bi.src = S.ba.before;
      if (bv) { bv.poster = S.ba.before; bv.src = S.ba.after; }
    }
  }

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

  // Свернули мини-приложение — ставим анимации и видео на паузу, вернули — продолжаем.
  const pausedVideos = new Set();
  const setPaused = (on) => {
    document.documentElement.classList.toggle("paused", on);
    if (on) {
      document.querySelectorAll("video").forEach((v) => { if (!v.paused) { pausedVideos.add(v); v.pause(); } });
    } else {
      pausedVideos.forEach((v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); });
      pausedVideos.clear();
    }
  };
  document.addEventListener("visibilitychange", () => setPaused(document.hidden));
  if (can("8.0")) {
    try { tg.onEvent("deactivated", () => setPaused(true)); tg.onEvent("activated", () => setPaused(false)); } catch (e) {}
  }
  const haptic = (kind = "light") => {
    try {
      if (!can("6.1")) return;
      if (kind === "ok") tg.HapticFeedback.notificationOccurred("success");
      else if (kind === "select") tg.HapticFeedback.selectionChanged();
      else tg.HapticFeedback.impactOccurred(kind);
    } catch (e) {}
  };

  // Ссылки в Telegram открываем средствами Telegram. Новые версии Telegram оставляют мини-приложение открытым
  // поверх чата, поэтому закрываем его сами: человек сразу видит ответ бота или нужный чат.
  const openTg = (url) => {
    haptic();
    if (!tg) { window.open(url, "_blank", "noopener"); return; }
    tg.openTelegramLink(url);
    setTimeout(() => { try { tg.close(); } catch (e) {} }, 150);
  };
  const openBot = (payload) => openTg(`https://t.me/${S.bot}${payload ? `?start=${encodeURIComponent(payload)}` : ""}`);

  const toast = (text) => {
    const t = $("[data-toast]");
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => t.classList.remove("show"), 1800);
  };
  const copy = async (text, msg = U.copied) => {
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
    $$("[data-user-name]").forEach((el, i) => { el.textContent = name || (i === 0 ? U.friend : U.guest); });
    $("[data-user-handle]").textContent = user && user.username ? "@" + user.username : U.handleHint;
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
    $("[data-toc]").innerHTML = C.toc.map(([n, t]) => `<li><b>${esc(n)}</b><span>${esc(t)}</span></li>`).join("");

    $("[data-free-steps]").innerHTML = C.freeSteps.map((s, i) => `
      <article class="step" data-step="${esc(s.id)}">
        <button class="step-head" data-step-toggle>
          <span class="step-num">${i + 1}</span>
          <div><h3>${esc(s.title)}</h3><span class="tag">${esc(s.tag)}</span></div>
          <span class="chev">⌄</span>
        </button>
        <div class="step-body"><div>
          <p class="muted">${esc(s.text)}</p>
          ${s.methods ? `<ol class="methods">${s.methods.map(([name, desc]) => `<li><b>${esc(name)}</b><span>${esc(desc)}</span></li>`).join("")}</ol>` : ""}
          ${s.prompt ? `<div class="prompt">${esc(s.prompt)}</div>` : ""}
          ${s.quizTitle ? `<div class="step-quiz"><b>${esc(s.quizTitle)}</b><p class="muted small">${esc(s.quizText)}</p></div>` : ""}
          <p class="done-note">${esc(U.doneIf)} ${esc(s.done)}</p>
          <div class="step-actions">
            ${s.prompt ? `<button class="btn btn-soft" data-copy="${esc(s.prompt)}">${esc(U.copyPrompt)}</button>`
              : s.quizBtn ? `<button class="btn btn-primary" data-quiz-open>${esc(s.quizBtn)}</button>` : ""}
            <button class="btn btn-ghost" data-step-done>${esc(U.markDone)}</button>
          </div>
        </div></div>
      </article>`).join("");
    // Тест переехал внутрь шага «Варианты генерации» — отдельную кнопку под шагами тогда прячем
    const quizInSteps = C.freeSteps.some((s) => s.quizBtn);
    $$("[data-quiz-open][data-i18n='freeQuiz']").forEach((el) => { el.hidden = quizInSteps; });

    $("[data-locked-steps]").innerHTML = C.lockedSteps.map((s) => `
      <div class="lock"><span class="ico"><svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.5v2"/></svg></span><div><b>${esc(s.title)}</b><p>${esc(s.text)}</p></div></div>`).join("");

    $("[data-inside]").innerHTML = C.inside.map((t) => `<li>${esc(t)}</li>`).join("");
    $("[data-for-you]").innerHTML = C.forYou.map((t) => `<li>${esc(t)}</li>`).join("");
    $("[data-not-for-you]").innerHTML = C.notForYou.map((t) => `<li>${esc(t)}</li>`).join("");
    $("[data-faq]").innerHTML = C.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");

  }

  /* ---------- Стили ---------- */
  const LOCK_SVG = `<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/><path d="M12 14.5v2"/></svg>`;
  let styleTab = ST.tabs[0] ? ST.tabs[0].key : "";

  function renderStyles() {
    if (!ST.tabs.length) return;
    $("[data-style-total]").textContent = fmt(U.moreTitle, { n: ST.total });
    $("[data-style-tabs]").innerHTML = ST.tabs.map((t) =>
      `<button class="${t.key === styleTab ? "on" : ""}" data-style-tab="${esc(t.key)}">${esc(t.label)} <small>${t.count}</small></button>`).join("");
    const tab = ST.tabs.find((t) => t.key === styleTab);
    $("[data-style-note]").textContent = U.tabNote[tab.key] || "";
    $("[data-style-grid]").innerHTML = tab.items.map((s) => s.free ? `
      <a class="style-card" href="#/style/${esc(s.id)}">
        <div class="style-img"><img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy">
          <span class="chip">${esc(s.checked ? U.chipChecked : U.chipFree)}</span></div>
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
    if (!s) { box.innerHTML = `<a class="back" href="#/styles">${esc(U.allStyles)}</a><p class="muted">${esc(U.lockedStyle)}</p>`; return; }
    box.innerHTML = `
      <article class="style-page">
        <a class="back" href="#/styles">${esc(U.allStyles)}</a>
        <div class="style-hero"><img src="${esc(s.img)}" alt="${esc(s.name)}"></div>
        <span class="eyebrow">${esc(t.label)}</span>
        <h1>${esc(s.name)}</h1>
        <p class="style-desc">${esc(s.desc)}</p>
        <div class="facts">
          <div><b>${esc(t.label)}</b><span>${esc(U.factMethod)}</span></div>
          <div><b>${esc(s.needs)}</b><span>${esc(U.factNeeds)}</span></div>
          <div><b>${esc(s.checked ? U.factChecked : U.factNew)}</b><span>${esc(s.checked ? U.factCheckedSub : U.factNewSub)}</span></div>
        </div>
        <h3>${esc(U.styleMdTitle)}</h3>
        <p class="muted small">${esc(U.styleMdNote)}</p>
        <div class="prompt style-md">${esc(s.styleMd)}</div>
        <button class="btn btn-soft wide" data-copy="${esc(s.styleMd)}">${esc(U.copyStyleMd)}</button>
        ${s.sample ? `<h3>${esc(U.sampleTitle)}</h3><p class="muted small">${esc(U.sampleNote)}</p>
          <div class="prompt">${esc(s.sample)}</div><button class="btn btn-soft wide" data-copy="${esc(s.sample)}">${esc(U.copy)}</button>` : ""}
        ${list(esc(U.moveTitle), s.move)}
        ${list(esc(U.subsTitle), s.subs)}
        ${list(esc(U.watchTitle), s.watch)}
        ${s.change ? `<div class="style-tip"><b>${esc(U.ownTitle)}</b><p>${esc(s.change)}</p></div>` : ""}
        <a class="btn btn-ghost wide" href="#/free">${esc(U.startFree)}</a>
        <button class="btn btn-primary wide" data-buy="main">${esc(fmt(U.allInGuide, { n: ST.total }))}</button>
      </article>`;
  }

  /* ---------- Прогресс бесплатных шагов ---------- */
  function paintProgress() {
    const total = C.freeSteps.length;
    const n = C.freeSteps.filter((s) => done.has(s.id)).length;
    const pct = Math.round((n / total) * 100);
    $("[data-progress] i").style.width = pct + "%";
    $("[data-progress] span").textContent = pct + "%";
    $$("[data-step]").forEach((el) => {
      const on = done.has(el.dataset.step);
      el.classList.toggle("done", on);
      $("[data-step-done]", el).textContent = on ? U.doneMark : U.markDone;
    });
    $("[data-ring] .ring-val").style.strokeDashoffset = String(100.5 * (1 - n / total));
    $("[data-ring] b").textContent = `${n}/${total}`;
    $("[data-ring-text]").textContent = n === total ? U.ringAll : fmt(U.ringN, { n, t: total });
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
    if (quiz.i < C.quiz.length) {
      const q = C.quiz[quiz.i];
      body.innerHTML = `
        <div class="quiz-dots">${C.quiz.map((_, k) => `<i class="${k <= quiz.i ? "on" : ""}"></i>`).join("")}</div>
        <div class="quiz-q">${esc(q.q)}</div>
        <div class="quiz-a">${q.a.map(([t], k) => `<button data-answer="${k}">${esc(t)}</button>`).join("")}</div>`;
      return;
    }
    const best = Object.entries(quiz.score).sort((a, b) => b[1] - a[1])[0];
    const r = C.quizResults[best ? best[0] : "img"];
    haptic("ok");
    body.innerHTML = `
      <div class="quiz-result">
        <span class="chip">${esc(U.quizFits)}</span>
        <h3>${esc(r.title)}</h3>
        <p class="muted">${esc(r.text)}</p>
        <p class="small"><b>${esc(U.quizNeed)}</b> ${esc(r.need)}</p>
        <a class="btn btn-primary wide" href="#/free" data-quiz-close>${esc(U.quizStart)}</a>
        <a class="btn btn-ghost wide" href="#/guide" data-quiz-close>${esc(U.quizGuide)}</a>
      </div>`;
  }

  /* ---------- Навигация ---------- */
  const TABS = ["home", "free", "styles", "guide", "profile"];
  const PARENT = { style: "styles" };
  let current = "";

  function route() {
    const [name = "home", arg] = location.hash.replace(/^#\/?/, "").split(/[?&]/)[0].split("/");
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
        tg.MainButton.setParams({ text: fmt(U.mainButton, { p: S.price.main }), is_visible: true });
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

  /* ---------- Слайдер до/после ---------- */
  function initBA() {
    const ba = $("[data-ba]");
    const input = $("input", ba);
    const set = () => ba.style.setProperty("--pos", input.value + "%");
    input.addEventListener("input", () => { set(); if (Number(input.value) % 10 === 0) haptic("select"); });
    set();
  }

  /* ---------- Клики ---------- */
  // Шаг отмечен готовым: закрываем его, открываем следующий и прокручиваем к его началу.
  // Прокручиваем, когда оба шага доиграли анимацию (иначе позиция ещё «плывёт»), и в конце сверяем позицию.
  // После последнего шага прокручиваем к блоку «В полном гайде».
  function finishStep(step) {
    step.classList.remove("open");
    let next = step.nextElementSibling;
    const last = !next || !next.matches(".step");
    if (last) next = $(".locked-wrap");  // после последнего шага — к блоку «В полном гайде»
    if (!next) return;
    if (!last) next.classList.add("open");
    const settled = (body) => new Promise((resolve) => {
      const end = (e) => { if (e.target === body) { body.removeEventListener("transitionend", end); resolve(); } };
      body.addEventListener("transitionend", end);
      setTimeout(resolve, 450);
    });
    Promise.all([settled($(".step-body", step)), last ? null : settled($(".step-body", next))]).then(() => {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      next.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      const fix = () => {
        const want = parseFloat(getComputedStyle(next).scrollMarginTop) || 0;
        if (Math.abs(next.getBoundingClientRect().top - want) > 4) next.scrollIntoView({ block: "start" });
      };
      setTimeout(fix, 900);
    });
  }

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
      const step = t.closest(".step");
      const id = step.dataset.step;
      done.has(id) ? done.delete(id) : done.add(id);
      store.set("free_done", [...done].join(","));
      haptic(done.has(id) ? "ok" : "light");
      paintProgress();
      if (done.has(id)) finishStep(step);
    } else if (t.dataset.copy) {
      copy(t.dataset.copy, U.promptCopied);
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
      const add = C.quiz[quiz.i].a[Number(t.dataset.answer)][1];
      Object.entries(add).forEach(([k, v]) => (quiz.score[k] = (quiz.score[k] || 0) + v));
      quiz.i += 1;
      haptic("select");
      paintQuiz();
    }
    if (t.matches("[data-quiz-close]")) closeQuiz();
  });
  $(".sheet-backdrop").addEventListener("click", closeQuiz);

  /* ---------- Старт ---------- */
  applyI18n();
  renderStatic();
  renderStyles();
  fillUser();
  initBA();
  window.addEventListener("hashchange", route);
  route();
  store.get("free_done").then((v) => {
    done = new Set((v || "").split(",").filter(Boolean));
    paintProgress();
  });
})();
