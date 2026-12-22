import Image from "next/image";
import Link from "next/link";
import { stylePickerEntries } from "@/lib/projects";

// The work itself, drifting right under the hero, so the first scroll shows
// real sites instead of a list of trade names. Pure CSS loop: the list is
// rendered twice and slides by half. Pauses under the pointer or keyboard
// focus; under reduced motion it's a plain swipeable row (globals.css).
export function WorkStrip() {
  return (
    <section
      aria-label="Site styles we build"
      className="work-strip overflow-hidden border-y border-line bg-surface py-5 md:py-6"
    >
      <ul className="work-track flex w-max">
        {[0, 1].map((copy) =>
          stylePickerEntries.map((e) => (
            <li
              key={`${copy}-${e.slug}`}
              className={`pr-4 md:pr-5 ${copy ? "work-clone" : ""}`}
              aria-hidden={copy ? true : undefined}
            >
              <Link
                href={e.route}
                tabIndex={copy ? -1 : undefined}
                className="press group block w-60 md:w-80"
              >
                <span className="relative block aspect-[16/10] overflow-hidden rounded-sm bg-line">
                  <Image
                    src={e.screenshot}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 240px, 320px"
                    className="object-cover"
                  />
                </span>
                <span className="mt-3 flex items-baseline justify-between text-sm">
                  <span>{e.label}</span>
                  <span className="text-accent">View style →</span>
                </span>
              </Link>
            </li>
          )),
        )}
      </ul>
    </section>
  );
}
