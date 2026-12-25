import { SITE } from "@/lib/site";

// The opening, after Kopp's gradient sweep: the name lands in thin strips on a
// bone sheet, dark climbs from the bottom corners and closes at the top, then
// the hero fades up out of it while its words rise.
//
// It sits on top of the hero and changes nothing under it. All CSS (globals.css,
// "Gradient sweep"); the script only decides whether to play it. It plays once
// per visit, not for reduced motion or #section links, and any tap, scroll or
// key ends it. Without JavaScript it never appears.
const SCRIPT = `(function(){try{
var d=document.documentElement,w=window;
if(location.pathname!=="/"||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("vilas-opening"))return;
sessionStorage.setItem("vilas-opening","1");
d.classList.add("opening-on");
var done=function(){d.classList.remove("opening-on");ev.forEach(function(t){w.removeEventListener(t,done)});document.removeEventListener("animationend",end)};
var end=function(e){if(e.animationName==="opening-out")done()};
var ev=["click","wheel","touchmove","keydown"];
ev.forEach(function(t){w.addEventListener(t,done,{passive:true})});
document.addEventListener("animationend",end);
setTimeout(done,4000);
}catch(e){}})()`;

const STRIPS = 9;

export function Opening() {
  const name = `${SITE.brand.toUpperCase()}${SITE.domain.slice(SITE.domain.indexOf("."))}`;

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <div aria-hidden="true" className="opening">
        <div className="opening-sheet" />
        <div className="opening-mark font-wordmark">
          {Array.from({ length: STRIPS }, (_, i) => (
            <p
              key={i}
              style={{
                clipPath: `inset(${(i * 100) / STRIPS}% -5% ${100 - ((i + 1) * 100) / STRIPS - 0.6}% -5%)`,
                animationDelay: `${120 + i * 45}ms`,
              }}
            >
              {name}
            </p>
          ))}
        </div>
      </div>
    </>
  );
}
