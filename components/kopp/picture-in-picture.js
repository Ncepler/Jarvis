// From the kopp-design skill (pictureInPicture), only the effect this site uses.
import { clamp, damp, EASE, reducedMotion, h, photo, masked, scope, pin } from "./kopp-core.js";

/* 4. PICTURE IN PICTURE ------------------------------------------------- */
export function pictureInPicture(root, { items, onOpen } = {}) {
  const s = scope(root, "pip"), n = items.length;
  const { stage, progress, scrollTo } = pin(s, root, n * 0.6 + 1);
  const bgs = items.map((it) => h("div.kp-pp-bg", { "aria-hidden": "true" }, photo(it)));
  const pics = items.map((it) => h("div.kp-pp-pic", {}, photo({ ...it, src: it.inner || it.src })));
  const heads = items.map((it) => h("div.kp-pp-head", {}, h("h3", {}, masked(it.title)), h("p", {}, masked(it.sub || ""))));
  const count = h("span");
  const view = h("span.kp-pp-cursor", { "aria-hidden": "true" }, "Visit");
  stage.append(...bgs, h("button.kp-pp-frame", { type: "button", "aria-label": items[0]?.title ? "Visit this site" : "Visit", onclick: () => onOpen?.(items[index], index) }, pics), ...heads,
    h("div.kp-pp-foot", {}, h("span", {}, "Client sites"), count), view);
  let index = 0, busy = false, running = [];
  const show = (i) => {
    [bgs, pics, heads].forEach((set) => set.forEach((el, k) => { el.style.visibility = k === i ? "visible" : "hidden"; el.style.zIndex = ""; }));
    count.textContent = `${String(i + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
  };
  async function go(to) {
    const from = index, d = to > from ? 1 : -1;
    busy = true; index = to;
    const run = (el, frames, dur, delay = 0, easing = EASE.curtain) => {
      const a = el.animate(frames, { duration: reducedMotion() ? 1 : dur, delay: reducedMotion() ? 0 : delay, easing, fill: "both" });
      running.push(a); return a.finished;
    };
    const D = 1100, [bIn, bOut, pIn, pOut, hIn, hOut] = [bgs[to], bgs[from], pics[to], pics[from], heads[to], heads[from]];
    [bIn, pIn, hIn].forEach((el) => { el.style.visibility = "visible"; el.style.zIndex = 1; });
    // Background wipes one way behind an edge that tilts on the way. It
    // starts level: starting tilted would show a gap behind the old image.
    const shut = d > 0 ? "polygon(0 100%,100% 100%,100% 110%,0 110%)" : "polygon(0 -10%,100% -10%,100% 0%,0 0%)";
    const all = d > 0 ? "polygon(0 -10%,100% 0%,100% 110%,0 110%)" : "polygon(0 -10%,100% -10%,100% 110%,0 100%)";
    // ...while the small picture wipes the opposite way. That is the whole trick.
    const picShut = d > 0 ? "inset(0 0 100% 0)" : "inset(100% 0 0 0)";
    const text = (el, k) => el.querySelectorAll(".kp-mask-in")[k];
    const jobs = [
      run(bIn, [{ clipPath: shut }, { clipPath: all }], D),
      run(bIn.firstChild, [{ transform: `translateY(${d * 22}%)` }, { transform: "none" }], D),
      run(bOut.firstChild, [{ transform: "none" }, { transform: `translateY(${-d * 22}%)` }], D),
      run(pIn, [{ clipPath: picShut }, { clipPath: "inset(0 0 0 0)" }], D),
      run(pIn.firstChild, [{ transform: `translateY(${-d * 26}%)` }, { transform: "none" }], D),
      run(pOut.firstChild, [{ transform: "none" }, { transform: `translateY(${d * 26}%)` }], D),
    ];
    [0, 1].forEach((k) => {
      jobs.push(run(text(hOut, k), [{ transform: "none", opacity: 1 }, { transform: `translateY(${-d * 105}%)`, opacity: 0 }], 380));
      jobs.push(run(text(hIn, k), [{ transform: `translateY(${d * 105}%)` }, { transform: "none" }], 700, 560 + k * 90, EASE.out));
    });
    try { await Promise.all(jobs); } catch { return; }
    show(to); running.forEach((a) => a.cancel()); running = []; busy = false;
  }
  show(0);
  let mx = 0, my = 0, cx = 0, cy = 0;
  s.on(stage, "pointermove", (e) => { const r = stage.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; if (e.pointerType === "mouse") view.classList.add("is-on"); });
  s.on(stage, "pointerleave", () => view.classList.remove("is-on"));
  s.on(stage, "keydown", (e) => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); scrollTo(clamp(index + d, 0, n - 1) / (n - 1)); } });
  s.loop((dt) => {
    // The scroll only picks the project; the change itself plays at its own
    // pace, one step at a time, so a hard flick still looks right.
    const goal = Math.round(progress() * (n - 1));
    if (!busy && goal !== index) go(index + Math.sign(goal - index));
    cx = damp(cx, mx, 9, dt); cy = damp(cy, my, 9, dt);
    view.style.transform = `translate3d(${cx}px,${cy}px,0)`;
  });
  s.undo(() => running.forEach((a) => a.cancel()));
  return { destroy: s.destroy };
}
