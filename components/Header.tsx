"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site, whatsappLink } from "@/lib/site";
import Logo from "./Logo";

const darkTop = (p: string) => p === "/" || p === "/about" || p.startsWith("/products/");

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > window.innerHeight * 0.12);
      if (Math.abs(y - last) > 6) { setHidden(y > last && y > 300); last = y; }
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.documentElement.style.setProperty("--head", hidden ? "0px" : `${bar.current!.offsetHeight}px`);
  }, [hidden]);
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const d = dialog.current!;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const light = darkTop(pathname) && !scrolled;
  return (
    <header
      ref={bar}
      onFocus={() => setHidden(false)}
      className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-500 ease-rail ${light ? "on-dark text-white" : "bg-paper text-ink"} ${hidden && !open ? "-translate-y-full" : ""}`}
    >
      <a href="#main" className="absolute left-4 top-2 z-10 -translate-y-24 bg-white px-4 py-2 text-ink focus:translate-y-0">Skip to content</a>
      <div className="flex items-center justify-between px-gutter py-3 lg:py-4">
        <Link href="/" aria-label="Srishti Modular Systems, home"><Logo className="w-28 lg:w-36" /></Link>
        <nav aria-label="Main" className="hidden items-center gap-9 lg:flex">
          {nav.map((n) => {
            const on = pathname.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} aria-current={on ? "page" : undefined} className="group relative py-2 font-medium">
                <span aria-hidden="true" className={`absolute inset-x-0 top-0 h-[3px] origin-left bg-current transition-transform duration-500 ease-rail ${on ? "" : "scale-x-0 group-hover:scale-x-100"}`} />
                {n.label}
              </Link>
            );
          })}
        </nav>
        <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="-mr-3 flex min-h-11 items-center gap-2.5 px-3 font-medium lg:hidden">Menu<span aria-hidden="true" className="grid gap-[5px]"><i className="block h-[2px] w-6 bg-current" /><i className="block h-[2px] w-6 bg-current" /></span></button>
      </div>
      <dialog ref={dialog} onClose={() => setOpen(false)} aria-label="Menu" className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-ink text-white" data-lenis-prevent>
        <div className="flex min-h-full flex-col px-gutter py-4">
          <div className="flex items-center justify-between">
            <Logo className="w-[7.5rem]" />
            <button type="button" onClick={() => setOpen(false)} className="-mr-3 min-h-11 px-3 font-medium">Close</button>
          </div>
          <nav aria-label="Mobile" className="my-auto flex flex-col gap-6 py-10">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="hang w-fit text-[2.6rem]">
                <span className="hang-word"><span className="hang-bar" /><span className="hang-text">{n.label}</span></span>
              </Link>
            ))}
          </nav>
          <div className="grid grid-cols-2 gap-3 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <a href={site.phones[0].href} className="btn btn-light !px-3">Call us</a>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line !px-3">WhatsApp us</a>
          </div>
        </div>
      </dialog>
    </header>
  );
}
