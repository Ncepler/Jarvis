/* The bottom morphing navigation from the menu-navigations skill: a bar at the
   foot of the screen that grows up into the menu. Engine in menu-core.js. */
import { h, anchor, list, toggle, newId, engine } from "./menu-core.js";

const nav = (cls, id, ...kids) => h("nav.mn-panel" + cls, { id, "aria-label": "Main" }, ...kids);
const brandLink = (o) => h("a.mn-brand", { href: o.home || "/", "aria-label": `${o.brand || ""} home`.trim() }, o.brand);

/* 5. Bottom morphing navigation. */
export function bottomMorph(o) {
  const id = newId(), button = toggle(id), n = o.links.length;
  const panel = nav("", id, h("div.mn-body", {}, h("div.mn-row", {}, list("mn-links", o.links.map((l, i) => anchor("a.mn-link", l, i))), h("span.mn-logo.mn-arrive", { "aria-hidden": "true", style: { "--i": 1 } }, o.mark || h("i"))),
    h("div.mn-foot", {}, list("mn-small", (o.small || []).map((l) => anchor("a.mn-arrive", l, n))), list("mn-small", (o.social || []).map((l) => anchor("a.mn-arrive", l, n)))),
    o.cta && anchor("a.mn-cta.mn-arrive", o.cta, n + 1)));
  return engine("bottom", { bar: h("div.mn-bar", {}, h("span.mn-pill"), button, o.brand && brandLink(o), o.cta && anchor("a.mn-cta", o.cta, 0)), panel, scrim: h("div.mn-scrim"), button }, o);
}
