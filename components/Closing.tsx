import Link from "next/link";
import Hang from "./Hang";
import Photo from "./Photo";
import { whatsappLink } from "@/lib/site";

export default function Closing({ lines = ["Tell us", "about your floor"], image = "/images/reception-1.jpg", alt = "Fluted walnut reception desk with an olive tree beside a tall window", product }: { lines?: string[]; image?: string; alt?: string; product?: string }) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink text-white [--bg:var(--color-ink)]">
      <Photo src={image} alt={alt} className="!absolute inset-0" strips={6} />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(27_42_53/.9),rgb(27_42_53/.15)_75%)]" />
      <div className="relative flex min-h-[72svh] lg:min-h-[90svh] flex-col justify-end gap-10 px-gutter pb-14 pt-32 lg:pb-20 lg:pt-40">
        <Hang lines={lines} />
        <div className="flex flex-wrap items-end justify-between gap-8">
          <p className="lead max-w-[38ch]">Send a floor plan, a headcount or just a rough idea. We&rsquo;ll come back with layouts and finishes to look at.</p>
          <div className="flex gap-3 max-sm:w-full">
            <Link href={product ? `/contact?product=${product}` : "/contact"} className="btn btn-light max-sm:flex-1 max-sm:!px-3">Send an enquiry</Link>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line max-sm:flex-1 max-sm:!px-3">WhatsApp us</a>
          </div>
        </div>
      </div>
    </section>
  );
}
