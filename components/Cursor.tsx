"use client";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/** A small label that follows the pointer over elements with data-cursor. The real cursor stays. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (!window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    gsap.set(el, { scale: 0, xPercent: -50, yPercent: -50 });
    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3" });
    let label = "";
    const move = (e: PointerEvent) => {
      x(e.clientX); y(e.clientY + 44);
      const next = (e.target as Element).closest?.("[data-cursor]")?.getAttribute("data-cursor") ?? "";
      if (next === label) return;
      label = next;
      if (next) el.textContent = next;
      gsap.to(el, { scale: next ? 1 : 0, duration: 0.3, overwrite: "auto" });
    };
    const leave = () => { if (!label) return; label = ""; gsap.to(el, { scale: 0, duration: 0.2, overwrite: "auto" }); };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", leave, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => { window.removeEventListener("pointermove", move); window.removeEventListener("scroll", leave); document.documentElement.removeEventListener("pointerleave", leave); };
  }, []);
  return <div ref={ref} aria-hidden="true" className="pointer-events-none fixed left-0 top-0 z-[80] scale-0 bg-white px-3 pb-0.5 pt-1 text-sm font-medium text-ink" />;
}
