"use client";
import { useEffect, useRef, type ReactNode } from "react";

/** On small screens its list swipes sideways, with a rail below showing how far along you are. */
export default function Swipe({ children, className = "" }: { children: ReactNode; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const thumb = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = box.current!.querySelector<HTMLElement>("[data-swipe]");
    if (!el) return;
    const on = () => {
      const t = thumb.current;
      if (!t || !el.scrollWidth) return;
      const share = Math.min(1, el.clientWidth / el.scrollWidth);
      t.style.width = `${share * 100}%`;
      t.style.left = `${(el.scrollLeft / el.scrollWidth) * 100}%`;
    };
    on();
    el.addEventListener("scroll", on, { passive: true });
    const ro = new ResizeObserver(on);
    ro.observe(el);
    return () => { el.removeEventListener("scroll", on); ro.disconnect(); };
  }, []);
  return (
    <div ref={box} className={className}>
      {children}
      <div aria-hidden="true" className="relative mx-gutter mt-7 h-[3px] bg-mist lg:hidden"><span ref={thumb} className="absolute inset-y-0 left-0 w-1/4 bg-ink" /></div>
    </div>
  );
}
