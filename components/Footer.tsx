import Link from "next/link";
import type { ReactNode } from "react";
import { nav, site, whatsappLink } from "@/lib/site";
import { products } from "@/lib/products";
import Logo from "./Logo";

/** A plain column on desktop, a tap-to-open row on phones. */
function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <details className="group border-t border-white/25 lg:hidden">
        <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-lg font-medium [&::-webkit-details-marker]:hidden">
          {title}
          <span aria-hidden="true" className="relative size-4"><i className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" /><i className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current transition-transform duration-300 group-open:scale-y-0" /></span>
        </summary>
        <div className="pb-5">{children}</div>
      </details>
      <nav aria-label={title} className="hidden lg:block">
        <h2 className="mb-4 font-medium text-oak">{title}</h2>
        {children}
      </nav>
    </>
  );
}

export default function Footer() {
  const link = "inline-flex min-h-11 items-center hover:underline lg:min-h-0";
  return (
    <footer className="on-dark bg-ink px-gutter pb-[calc(5.5rem+env(safe-area-inset-bottom))] pt-14 text-white lg:pb-8 lg:pt-20">
      <div className="flex flex-col lg:grid lg:grid-cols-[1.3fr_1.5fr_.7fr_1.1fr] lg:gap-14">
        <Logo className="mb-10 w-44 self-start lg:mb-0 lg:w-64" />
        <Group title="Products">
          <ul className="grid lg:grid-cols-2 lg:gap-x-8 lg:gap-y-2">
            {products.map((p) => <li key={p.slug}><Link className={link} href={`/products/${p.slug}`}>{p.name}</Link></li>)}
          </ul>
        </Group>
        <Group title="Company">
          <ul className="grid lg:gap-2">
            {[...nav.slice(1), { href: "/privacy", label: "Privacy" }].map((n) => <li key={n.href}><Link className={link} href={n.href}>{n.label}</Link></li>)}
          </ul>
        </Group>
        <div className="border-t border-white/25 pt-5 lg:border-0 lg:pt-0">
          <h2 className="mb-4 hidden font-medium text-oak lg:block">Visit or call</h2>
          <address className="not-italic lg:grid lg:gap-2">
            <span className="mb-2 block lg:mb-0">{site.address[0]}<br />{site.address[1]}</span>
            <span className="flex flex-wrap gap-x-6 lg:grid lg:gap-2">
              {site.phones.map((p) => <a key={p.href} href={p.href} className={`${link} w-fit`}>{p.label}</a>)}
              <a href={`mailto:${site.email}`} className={`${link} w-fit`}>{site.email}</a>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={`${link} w-fit`}>WhatsApp</a>
            </span>
          </address>
        </div>
      </div>
      <p className="mt-8 text-sm text-white/70 lg:mt-20">© {new Date().getFullYear()} {site.name}. Photographs show reference interiors.</p>
    </footer>
  );
}
