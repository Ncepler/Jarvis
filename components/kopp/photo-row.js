// From the kopp-design skill (photoRow), only the effect this site uses,
// adjusted for website screenshots (landscape cards, a visit link).
import { clamp, lerp, damp, EASE, reducedMotion, h, photo, masked, scope } from "./kopp-core.js";

/* 1. PHOTO ROW ---------------------------------------------------------- */
export function photoRow(root, { items, onOpen } = {}) {
  const s = scope(root, "photo-row");
  const stage = s.add(h("div.kp-stage", { tabindex: "0", "aria-label": "Photos. Drag or use the arrow keys." }));
  const n = items.length;
  let open = -1, changedAt = -1e9, target = 0, scroll = 0, dragged = false, first = true;
  const cards = items.map((it, i) => {
    const img = photo(it), el = h("button.kp-row-card", { type: "button", "aria-label": `Open ${it.title}` }, img);
    el.addEventListener("click", () => { if (!dragged) set(open === i ? -1 : i); });
    stage.append(el);
    return { el, img, r: null };
  });
  const title = h("div.kp-row-title", { "aria-live": "polite" });
  const count = h("div.kp-row-count");
  stage.append(title, count);

  const L = () => {
    const W = stage.clientWidth, H = stage.clientHeight, m = W < 768;
    const cw = m ? W * 0.82 : Math.min(W * 0.46, H * 0.95), ch = cw * 0.625, gap = m ? 12 : W * 0.018;
    return { W, H, m, ch, cw, gap, max: (n - 1) * (cw + gap) };
  };
  function set(i) {
    open = i; changedAt = performance.now();
    title.replaceChildren();
    if (i >= 0) {
      const l = L(); target = clamp(i * (l.cw + l.gap), 0, l.max);
      const t = masked(items[i].title); title.append(t);
      t.firstChild.animate([{ transform: "translateY(105%)" }, { transform: "none" }], { duration: 700, delay: 380, easing: EASE.out, fill: "backwards" });
      title.append(h("a.kp-row-visit", { href: items[i].url, target: "_blank", rel: "noopener noreferrer", onclick: (e) => e.stopPropagation() }, "Visit the site"));
      onOpen?.(items[i], i);
    }
  }
  const want = (l, i) => {
    if (open >= 0) {
      if (i === open) return { x: 0, y: 0, w: l.W, h: l.H, iw: l.W, ix: 0 };
      // Everyone else drops into a strip at the bottom right.
      const tw = l.m ? 34 : l.W * 0.052, th = tw * 0.72, g = l.m ? 4 : 6, slot = i < open ? i : i - 1;
      return { x: l.W - 16 - (n - 1 - slot) * (tw + g) + g, y: l.H - th - 16, w: tw, h: th, iw: tw, ix: 0 };
    }
    const x = l.W / 2 - l.cw / 2 + i * (l.cw + l.gap) - scroll;
    const d = clamp((x + l.cw / 2 - l.W / 2) / (l.W / 2), -1.4, 1.4);
    // The photo is wider than its card and slides against it: the parallax.
    // (whole screenshot at the centre; it only zooms as it moves away)
    const iw = l.cw * (1 + 0.24 * Math.min(1, Math.abs(d)));
    return { x, y: (l.H - l.ch) / 2, w: l.cw, h: l.ch, iw, ix: (-(iw - l.cw) / 2) * (1 + d / 1.4) };
  };
  s.loop((dt, now) => {
    const l = L();
    scroll = damp(scroll, target, reducedMotion() ? 60 : 9, dt);
    cards.forEach((c, i) => {
      const t = want(l, i);
      if (!c.r || first) c.r = { ...t };
      // Slow right after opening or closing, tight while scrolling. The
      // others trail by distance, which gives the staggered fall.
      const since = (now - changedAt) / 1000, lag = open >= 0 && i !== open ? Math.abs(i - open) * 0.035 : 0;
      const rate = reducedMotion() ? 60 : since < lag ? 0 : since < 1.3 ? 6.5 : 26;
      for (const k in t) c.r[k] = damp(c.r[k], t[k], rate, dt);
      const big = i === open || c.r.w > l.cw * 1.15;
      Object.assign(c.el.style, { transform: `translate3d(${c.r.x}px,${c.r.y}px,0)`, width: `${c.r.w}px`, height: `${c.r.h}px`, zIndex: big ? 1 : 2 });
      c.el.classList.toggle("is-open", i === open);
      Object.assign(c.img.style, { width: `${c.r.iw}px`, transform: `translate3d(${c.r.ix}px,0,0)` });
    });
    first = false;
    const cur = open >= 0 ? open : clamp(Math.round(target / (l.cw + l.gap)), 0, n - 1);
    const txt = open >= 0 ? `${cur + 1} — ${n}` : `${items[cur].title} · ${cur + 1} — ${n}`;
    if (count.textContent !== txt) count.textContent = txt;
  });
  const snap = () => { const l = L(), u = l.cw + l.gap; target = clamp(Math.round(target / u) * u, 0, l.max); };
  let settle = 0;
  s.on(stage, "wheel", (e) => {
    // Sideways only, so a vertical wheel still scrolls the page.
    if (open >= 0 || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault(); target = clamp(target + e.deltaX, 0, L().max);
    clearTimeout(settle); settle = setTimeout(snap, 140);
  }, { passive: false });
  s.undo(() => clearTimeout(settle));
  let down = null;
  s.on(stage, "pointerdown", (e) => { dragged = false; if (open < 0 && !e.target.closest("a")) down = { x: e.clientX, at: target, v: 0, lx: e.clientX, lt: e.timeStamp }; });
  s.on(window, "pointermove", (e) => {
    if (!down) return;
    const dx = e.clientX - down.x;
    if (Math.abs(dx) > 6) dragged = true;
    if (!dragged) return;
    down.v = lerp(down.v, (e.clientX - down.lx) / Math.max(1, e.timeStamp - down.lt), 0.5);
    down.lx = e.clientX; down.lt = e.timeStamp;
    target = clamp(down.at - dx, 0, L().max);
  });
  const up = () => { if (down && dragged) { target -= down.v * 260; snap(); } down = null; };
  s.on(window, "pointerup", up); s.on(window, "pointercancel", up);
  s.on(stage, "keydown", (e) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (e.key === "Escape" && open >= 0) set(-1);
    if (!d) return;
    e.preventDefault();
    if (open >= 0) set((open + d + n) % n);
    else { const l = L(); target = clamp(target + d * (l.cw + l.gap), 0, l.max); snap(); }
  });
  { const l = L(); target = scroll = Math.min(2, n - 1) * (l.cw + l.gap); }
  return { open: set, destroy: () => { cards.forEach((c) => c.el.remove()); s.destroy(); } };
}
