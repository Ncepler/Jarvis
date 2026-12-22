// From the kopp-design skill (hotelSlider), only the effect this site uses.
import { h, photo, scope } from "./kopp-core.js";

/* 3. HOTEL SLIDER ------------------------------------------------------- */
export function hotelSlider(root, { items, cta = "More info", onOpen } = {}) {
  const s = scope(root, "hotel"), n = items.length;
  const stage = s.add(h("div.kp-stage", { role: "group", "aria-label": "Projects" }));
  let index = 0;
  const slides = items.map((it, i) => {
    const pic = h("button.kp-hs-pic", { type: "button", "aria-label": it.title, onclick: () => (i === index ? onOpen?.(it, i) : go(i)) }, photo(it, false));
    // The words belong to the slide, so they travel with it as they fade.
    const el = h("div.kp-hs-slide", {}, h("div.kp-hs-head", {}, h("h3", {}, it.title), h("p", {}, it.sub || "")), pic,
      h("div.kp-hs-body", {}, h("p", {}, it.text || ""), h("button.kp-hs-more", { type: "button", onclick: () => onOpen?.(it, i) }, cta)));
    stage.append(el);
    return { el, pic, rel: null };
  });
  const rel = (i) => { let r = (i - index) % n; if (r > n / 2) r -= n; if (r < -n / 2) r += n; return r; };
  function go(to) {
    index = (to + n) % n;
    slides.forEach((sl, i) => {
      const r = rel(i);
      // A slide that wrapped round the end must not fly across the screen.
      sl.el.classList.toggle("is-jump", sl.rel != null && Math.abs(r - sl.rel) > 1);
      sl.el.classList.toggle("is-on", r === 0);
      sl.el.classList.toggle("is-far", Math.abs(r) > 1);
      sl.el.style.setProperty("--rel", r);
      sl.pic.tabIndex = Math.abs(r) > 1 ? -1 : 0;
      sl.el.querySelector(".kp-hs-more").tabIndex = r === 0 ? 0 : -1;
      sl.rel = r;
    });
  }
  stage.append(h("button.kp-hs-prev", { type: "button", "aria-label": "Previous", onclick: () => go(index - 1) }, "‹"),
    h("button.kp-hs-next", { type: "button", "aria-label": "Next", onclick: () => go(index + 1) }, "›"));
  let x0 = null;
  s.on(stage, "touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  s.on(stage, "touchend", (e) => { const d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 40) go(index - Math.sign(d)); });
  s.on(stage, "keydown", (e) => { if (e.key === "ArrowRight") go(index + 1); if (e.key === "ArrowLeft") go(index - 1); });
  go(0);
  return { go, destroy: s.destroy };
}
