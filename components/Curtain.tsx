import { COPY, SITE } from "@/lib/site";

// The opening, after Kopp's curtain lift: a flat warm sheet with the name in the
// middle and a word each side. The words slip away, the sheet slides up, and the
// name follows more slowly. On phones it lands exactly on the hero's own name.
//
// It sits on top of the hero and changes nothing under it. All CSS (globals.css,
// "Curtain lift"); the script only decides whether to play it. It plays once per
// visit, not for reduced motion or #section links, and any tap, scroll or key
// ends it. Without JavaScript it never appears.
const SCRIPT = `(function(){try{
var d=document.documentElement,w=window;
if(location.pathname!=="/"||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches||sessionStorage.getItem("vilas-curtain"))return;
sessionStorage.setItem("vilas-curtain","1");
d.classList.add("curtain-on");
var done=function(){d.classList.remove("curtain-on");ev.forEach(function(t){w.removeEventListener(t,done)});document.removeEventListener("animationend",end)};
var end=function(e){if(e.animationName.indexOf("curtain-mark")===0)done()};
var ev=["click","wheel","touchmove","keydown"];
ev.forEach(function(t){w.addEventListener(t,done,{passive:true})});
document.addEventListener("animationend",end);
setTimeout(done,4000);
}catch(e){}})()`;

export function Curtain() {
  const dotted = SITE.domain.slice(SITE.domain.indexOf("."));

  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: SCRIPT }} />
      <div aria-hidden="true" className="curtain">
        <div className="curtain-sheet">
          {COPY.curtain.map((word, i) => (
            <span key={word} className="curtain-side" data-side={i}>
              <span>{word}</span>
            </span>
          ))}
        </div>
        <p className="curtain-mark font-wordmark">{`${SITE.brand.toUpperCase()}${dotted}`}</p>
      </div>
    </>
  );
}
