/* ВРЕМЕННО: диагностика чёрного экрана после сворачивания мини-приложения.
   Показывает в углу: перезагружалась ли страница и сколько заняла отрисовка. Убрать после проверки. */
(() => {
  const t0 = performance.now();
  const key = "diag-loads";
  let loads = [];
  try { loads = JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) {}
  const now = Date.now();
  const prev = loads[loads.length - 1];
  loads.push(now); loads = loads.slice(-20);
  try { localStorage.setItem(key, JSON.stringify(loads)); } catch (e) {}
  const nav = (performance.getEntriesByType("navigation")[0] || {});
  const hm = (t) => new Date(t).toTimeString().slice(0, 8);
  let resumes = 0, last = "";
  const box = document.createElement("div");
  box.style.cssText = "position:fixed;left:6px;bottom:6px;z-index:99999;font:11px/1.35 ui-monospace,Menlo,monospace;" +
    "color:#9ff;background:rgba(0,0,0,.72);padding:4px 7px;border-radius:7px;pointer-events:none;max-width:80vw";
  const draw = () => {
    box.textContent = `загрузка #${loads.length} в ${hm(now)}${prev ? ` (прошлая ${hm(prev)})` : ""} · ` +
      `тип: ${nav.type || "?"} · отрисовка ${Math.round(firstPaint)} мс · возвратов без перезагрузки: ${resumes}${last}`;
  };
  let firstPaint = 0;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    firstPaint = performance.now();
    const fp = performance.getEntriesByName("first-contentful-paint")[0];
    if (fp) firstPaint = fp.startTime;
    draw();
  }));
  let hiddenAt = 0;
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) { hiddenAt = performance.now(); return; }
    const back = performance.now();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      resumes++;
      last = ` · последний возврат: свёрнуто ${((back - hiddenAt) / 1000).toFixed(0)} с, кадр через ${Math.round(performance.now() - back)} мс`;
      draw();
    }));
  });
  const add = () => { document.body.appendChild(box); draw(); };
  if (document.body) add(); else document.addEventListener("DOMContentLoaded", add);
  void t0;
})();
