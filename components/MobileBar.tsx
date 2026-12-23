"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { getProduct } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

const icon = "size-[1.35rem] shrink-0";

/** Call, WhatsApp and quote buttons within thumb reach on phones and tablets. */
export default function MobileBar() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.35);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, [pathname]);

  // The contact page already has all three, and the bar would sit over the keyboard.
  if (pathname.replace(/\/$/, "") === "/contact") return null;
  const slug = pathname.startsWith("/products/") ? pathname.split("/")[2] : "";
  const product = getProduct(slug);
  const item = "flex min-h-[3.75rem] items-center justify-center gap-2 pt-0.5 font-medium active:bg-slate";
  return (
    <nav
      aria-label="Quick contact"
      inert={!show}
      className={`on-dark fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1fr_1.25fr_1.35fr] border-t-[3px] border-ink bg-ink pb-[env(safe-area-inset-bottom)] text-white transition-transform duration-500 ease-rail lg:hidden ${show ? "" : "translate-y-full"}`}
    >
      <a href={site.phones[0].href} className={item}>
        <svg viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M5 3h4l2 5-2.5 1.8a12 12 0 0 0 5.700 5.700L16 13l5 2v4a2 2 0 0 1-2.200 2A17 17 0 0 1 3 5.200 2 2 0 0 1 5 3Z" strokeLinejoin="round" /></svg>
        Call
      </a>
      <a href={whatsappLink(product ? `Hello Srishti Modular Systems, I would like to know more about ${product.name.toLowerCase()}.` : undefined)} target="_blank" rel="noopener noreferrer" className={`${item} border-l border-white/20`}>
        <svg viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3.500 20.500 5 16.200A8.700 8.700 0 1 1 8 19.200Z" strokeLinejoin="round" /><path d="M9 8.500c0 3.500 3 6.500 6.500 6.500l.8-1.700-2-1.100-.9.900a5 5 0 0 1-2.500-2.500l.9-.9-1.100-2Z" fill="currentColor" stroke="none" /></svg>
        WhatsApp
      </a>
      <Link href={product ? `/contact?product=${slug}` : "/contact"} className="flex min-h-[3.75rem] items-center justify-center bg-white pt-0.5 font-medium text-ink active:bg-mist">Get a quote</Link>
    </nav>
  );
}
