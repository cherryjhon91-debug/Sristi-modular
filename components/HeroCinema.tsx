"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, useGSAP, MOTION } from "@/lib/gsap";
import Hang from "./Hang";
import Image from "./Img";
import Slices from "./Slices";

const next = [
  { src: "/images/workstations-1.jpg", line: "Desks that join up as your team grows." },
  { src: "/images/conference-3.jpg", line: "Tables shaped to the room and the people in it." },
];

/**
 * Opening that stays put while you scroll and new rooms slide down over the first like partition panels.
 * Held with CSS "sticky" (.hero-run), not ScrollTrigger's pin: pinning moves the section in the page,
 * which makes the browser play the opening a second time.
 */
export default function HeroCinema() {
  const ref = useRef<HTMLDivElement>(null);
  // The later rooms wait until the first one has loaded.
  const [more, setMore] = useState(false);
  useEffect(() => {
    let t = 0;
    const go = () => { t = window.setTimeout(() => setMore(true), 300); };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => { clearTimeout(t); window.removeEventListener("load", go); };
  }, []);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      const scenes = gsap.utils.toArray<HTMLElement>(".scene-next", ref.current);
      // Park every panel above the screen first: a staggered fromTo only places its first panel.
      gsap.set(gsap.utils.toArray(".scene-next .slice", ref.current), { yPercent: -101 });
      gsap.set(gsap.utils.toArray(".scene-next .slice-in", ref.current), { yPercent: 62 });
      gsap.set(scenes, { autoAlpha: 1 });
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom bottom", scrub: 0.6, invalidateOnRefresh: true },
      });
      tl.fromTo(".hero-scale", { scale: 1 }, { scale: 1.1, duration: 1 }, 0)
        .to(".hero-copy", { yPercent: -28, autoAlpha: 0, duration: 0.5 }, 0.12);
      scenes.forEach((s, i) => {
        const at = 0.35 + i * 1.7;
        tl.fromTo(s.querySelectorAll(".slice"), { yPercent: -101 }, { yPercent: 0, duration: 0.75, ease: "power2.inOut", stagger: { each: 0.07, from: i ? "end" : "start" } }, at)
          .fromTo(s.querySelectorAll(".slice-in"), { yPercent: 62 }, { yPercent: 0, duration: 0.75, ease: "power2.inOut", stagger: { each: 0.07, from: i ? "end" : "start" } }, at)
          .fromTo(s.querySelector(".scene-shade"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3 }, at + 0.95)
          .fromTo(s.querySelector(".scene-line"), { yPercent: 105 }, { yPercent: 0, duration: 0.35, ease: "power2.out" }, at + 1.05);
        if (i < scenes.length - 1) tl.to(s.querySelector(".scene-line"), { yPercent: -105, duration: 0.25, ease: "power2.in" }, at + 1.6);
      });
      tl.to({}, { duration: 0.35 });

    });
  }, { scope: ref });

  return (
    <section ref={ref} className="hero-run on-dark text-white" aria-label="Introduction">
      <div className="hero-stage sticky top-0 h-svh min-h-[34rem] overflow-hidden bg-ink">
        <div className="hero-first scene">
          <div className="hero-scale absolute inset-0">
            <div className="hero-zoom absolute inset-0">
              <Image src="/images/hero.jpg" alt="Reception lobby with vertical walnut slats, a stone counter and pale marble walls" fill preload fetchPriority="high" sizes="(max-aspect-ratio: 3/2) 80vh, 100vw" className="object-cover object-[62%_50%]" />
            </div>
          </div>
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(27_42_53/.55),rgb(27_42_53/.12)_28%,rgb(27_42_53/.2)_45%,rgb(27_42_53/.88))]" />
        </div>

        <div className="hero-copy absolute inset-x-0 bottom-0 px-gutter pb-[clamp(2rem,6vh,4.5rem)]">
          <Hang as="h1" intro className="display-xl" lines={["Crafting Spaces.", "Defining Experiences."]} />
          <div className="mt-[clamp(2rem,5vh,3.5rem)] flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
            <div className="overflow-hidden"><p className="hero-sub lead max-w-[26ch]">Innovative Modular Furniture &amp; Interior Solutions.</p></div>
            <div className="flex gap-3 max-sm:w-full">
              <Link href="/products" className="hero-cta btn btn-light max-sm:flex-1 max-sm:!px-3">Explore Our Collection</Link>
              <Link href="/contact" className="hero-cta btn btn-line max-sm:!px-5">Contact Us</Link>
            </div>
          </div>
        </div>

        {next.map((s) => (
          <div key={s.src} className="scene scene-next pointer-events-none">
            <Slices src={s.src} load={more} />
            <div className="scene-shade absolute inset-0 bg-[linear-gradient(to_top,rgb(27_42_53/.85),transparent_55%)]" />
            <div className="absolute inset-x-0 bottom-0 px-gutter pb-[calc(4.5rem+4vh)] lg:pb-[clamp(2.5rem,8vh,5rem)]">
              <div className="overflow-hidden"><p className="scene-line title max-w-[18ch] pb-[0.15em] !text-[clamp(2rem,4.4vw,4.5rem)]">{s.line}</p></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
