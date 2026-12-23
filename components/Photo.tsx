"use client";
import { useRef } from "react";
import { gsap, useGSAP, DESKTOP } from "@/lib/gsap";
import { useReveal } from "@/lib/useReveal";
import Image from "./Img";

/** Photograph uncovered by sliding panels. On desktop it also drifts slightly with scroll. */
export default function Photo({ src, alt, sizes = "(max-aspect-ratio: 3/2) 75vh, 100vw", className = "", priority = false, strips = 4, drift = 9, focus = "50% 50%" }: {
  src: string; alt: string; sizes?: string; className?: string; priority?: boolean; strips?: number; drift?: number; focus?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useReveal(ref, priority);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(DESKTOP, () => {
      gsap.fromTo(".photo-img", { yPercent: -drift / 2 }, { yPercent: drift / 2, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } });
    });
  }, { scope: ref });
  return (
    <div ref={ref} data-play={priority ? "" : undefined} className={`photo relative overflow-hidden bg-mist ${className}`}>
      <div className="photo-scale absolute inset-0">
        <div className="photo-img absolute inset-x-0" style={{ top: `-${drift / 2 + 0.5}%`, bottom: `-${drift / 2 + 0.5}%` }}>
          <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className="object-cover" style={{ objectPosition: focus }} />
        </div>
      </div>
      {Array.from({ length: strips }, (_, i) => (
        <span key={i} aria-hidden="true" className="photo-strip absolute inset-y-0 origin-top scale-y-0 bg-[var(--bg)]" style={{ left: `${(i * 100) / strips}%`, width: `calc(${100 / strips}% + 1px)`, animationDelay: `${i * 50}ms` }} />
      ))}
    </div>
  );
}
