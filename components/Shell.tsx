"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import type Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";

const PANELS = 5;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smooth wheel scrolling, plus the sliding panels shown while moving between pages. */
export default function Shell({ children }: { children: ReactNode }) {
  const cover = useRef<HTMLDivElement>(null);
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const router = useRouter();
  const covered = useRef(false);
  const failSafe = useRef<number>(0);

  useEffect(() => {
    // Phones already scroll smoothly, so they never download this.
    if (reduced() || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let stop = () => {};
    let dead = false;
    import("lenis").then(({ default: Lenis }) => {
      if (dead) return;
      const l = new Lenis({ lerp: 0.13, anchors: true });
      lenis.current = l;
      (window as unknown as { __lenis?: Lenis }).__lenis = l;
      l.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => l.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      stop = () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; delete (window as unknown as { __lenis?: Lenis }).__lenis; };
    });
    return () => { dead = true; stop(); };
  }, []);

  // The new page has rendered beneath the panels: go to its top and open them.
  useEffect(() => {
    clearTimeout(failSafe.current);
    if (!covered.current) return;
    const el = cover.current!;
    const panels = el.querySelectorAll(".cover-panel");
    if (!window.location.hash) {
      window.scrollTo(0, 0);
      lenis.current?.scrollTo(0, { immediate: true, force: true });
    }
    ScrollTrigger.refresh();
    covered.current = false;
    const tween = gsap.to(panels, { yPercent: -101, duration: 0.45, ease: "power3.inOut", stagger: 0.03, onComplete: () => { gsap.set(el, { autoAlpha: 0 }); } });
    return () => { if (tween.progress() < 1) { tween.kill(); gsap.set(el, { autoAlpha: 0 }); } };
  }, [pathname]);

  useEffect(() => {
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reduced()) return;
      const a = (e.target as Element).closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      if (covered.current) return;
      covered.current = true;
      document.documentElement.style.setProperty("--open", "0s");
      const el = cover.current!;
      const panels = el.querySelectorAll(".cover-panel");
      const href = url.pathname + url.search + url.hash;
      router.prefetch(href);
      gsap.killTweensOf(panels);
      gsap.set(el, { autoAlpha: 1 });
      gsap.fromTo(panels, { yPercent: 101 }, {
        yPercent: 0, duration: 0.32, ease: "power3.inOut", stagger: 0.025,
        onComplete: () => {
          router.push(href, { scroll: false });
          // If the next page can't load, fall back to a normal visit.
          failSafe.current = window.setTimeout(() => { location.href = href; }, 8000);
        },
      });
    };
    // Capture phase on window runs before React's handler, so next/link stands down.
    window.addEventListener("click", click, true);
    return () => window.removeEventListener("click", click, true);
  }, [router]);

  return (
    <>
      {children}
      <div ref={cover} className="cover pointer-events-none fixed inset-0 z-[90]" aria-hidden="true">
        {Array.from({ length: PANELS }, (_, i) => (
          <div key={i} className="cover-panel absolute inset-y-0 bg-ink" style={{ left: `${(i * 100) / PANELS}%`, width: `calc(${100 / PANELS}% + 1px)` }} />
        ))}
      </div>
    </>
  );
}
