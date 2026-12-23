"use client";
import Image from "@/components/Img";
import Link from "next/link";
import { useState } from "react";
import { spaces } from "@/lib/projects";

/** Six sliding panels: side by side on desktop (point to open), stacked on phones (tap to open). */
export default function SpacePanels() {
  const [on, setOn] = useState(0);
  return (
    <ul className="flex h-[min(82svh,42rem)] min-h-[34rem] flex-col gap-1.5 lg:h-[min(80svh,52rem)] lg:flex-row">
      {spaces.map((s, i) => {
        const active = on === i;
        return (
          <li
            key={s.slug}
            onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }}
            onFocus={(e) => { if (e.target.matches(":focus-visible")) setOn(i); }}
            style={{ flexGrow: active ? 7 : 1 }}
            className="relative min-h-0 min-w-0 basis-0 overflow-hidden bg-ink transition-[flex-grow] duration-[700ms] ease-rail lg:duration-[900ms]"
          >
            <Link href={`/projects?type=${s.slug}`} data-cursor="View" className="on-dark absolute inset-0 block text-white focus-visible:-outline-offset-4">
              <span className="absolute left-1/2 top-1/2 block h-[min(48svh,25rem)] w-full -translate-x-1/2 -translate-y-1/2 lg:h-full lg:min-w-[58vw]">
                <Image src={s.images[0].src} alt="" fill sizes="(min-width: 60rem) 62vw, 100vw" className="object-cover" />
              </span>
              <span className={`absolute inset-0 transition-opacity duration-700 bg-[linear-gradient(to_top,rgb(27_42_53/.9),rgb(27_42_53/.1)_65%)] ${active ? "" : "lg:opacity-90"}`} />
              <span className={`absolute inset-0 bg-ink/55 transition-opacity duration-500 lg:hidden ${active ? "opacity-0" : ""}`} />
              <span className={`absolute bottom-4 left-4 right-4 block transition-[opacity,transform] duration-500 lg:bottom-6 lg:left-6 lg:right-6 lg:w-[min(30rem,80vw)] ${active ? "delay-300" : "translate-y-4 opacity-0"}`}>
                <span className="title block max-lg:!text-[1.5rem]">{s.name}</span>
                <span className="mt-1.5 block max-w-[42ch]">{s.text}</span>
                <span className="link mt-2 inline-block pt-1 font-medium lg:hidden">See photos</span>
              </span>
              <span aria-hidden="true" className={`absolute bottom-6 left-1/2 hidden -translate-x-1/2 rotate-180 whitespace-nowrap text-lg font-medium transition-opacity duration-300 [writing-mode:vertical-rl] lg:block ${active ? "opacity-0" : "opacity-100 delay-300"}`}>{s.name}</span>
            </Link>
            {!active && (
              <button type="button" onClick={() => setOn(i)} aria-expanded="false" className="on-dark absolute inset-0 flex items-center justify-between px-4 pt-0.5 text-left text-lg font-medium text-white focus-visible:-outline-offset-4 lg:hidden">
                {s.name}
                <span aria-hidden="true" className="relative size-4 shrink-0"><i className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" /><i className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current" /></span>
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
