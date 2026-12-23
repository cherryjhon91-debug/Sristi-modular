"use client";
import { useEffect, useLayoutEffect, type RefObject } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
let io: IntersectionObserver | null = null;
const observer = () =>
  (io ??= new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      const el = e.target as HTMLElement;
      io!.unobserve(el);
      delete el.dataset.wait;
      el.dataset.play = "";
    }
  }, { rootMargin: "0px 0px -12% 0px" }));

/** Plays an element's CSS opening once it scrolls into view. One shared observer, no scroll maths. */
export function useReveal(ref: RefObject<HTMLElement | null>, skip = false) {
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (skip || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let seen = false;
    // The first report tells us where it is: hide it only if it is still below the screen.
    const first = new IntersectionObserver(([e]) => {
      first.disconnect();
      if (seen || e.isIntersecting || e.boundingClientRect.top < 0) return;
      el.dataset.wait = "";
      observer().observe(el);
    });
    first.observe(el);
    return () => { seen = true; first.disconnect(); io?.unobserve(el); };
  }, [ref, skip]);
}
