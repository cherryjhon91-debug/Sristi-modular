import type { Metadata } from "next";
import Image from "@/components/Img";
import Link from "next/link";
import { notFound } from "next/navigation";
import Hang from "@/components/Hang";
import PanelThickness from "@/components/PanelThickness";
import Photo from "@/components/Photo";
import { getProduct, products } from "@/lib/products";
import Swipe from "@/components/Swipe";
import { site, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return { title: p.name, description: `${p.summary} From Srishti Modular Systems, Secunderabad.`, alternates: { canonical: `/products/${p.slug}` }, openGraph: { title: p.name, description: p.summary, images: [p.images[0].src] } };
}

export default async function ProductPage({ params }: Props) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const next = products[(products.indexOf(p) + 1) % products.length];
  const crumbs = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [["Products", "/products"], [p.name, `/products/${p.slug}`]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <section className="on-dark relative h-[80svh] min-h-[30rem] lg:h-svh lg:min-h-[34rem] overflow-hidden bg-ink text-white [--bg:var(--color-ink)]">
        <Photo src={p.images[0].src} alt={p.images[0].alt} priority strips={6} className="!absolute inset-0" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgb(27_42_53/.6),rgb(27_42_53/.15)_30%,rgb(27_42_53/.2)_45%,rgb(27_42_53/.9))]" />
        <div className="absolute inset-x-0 bottom-0 px-gutter pb-[clamp(2rem,6vh,4.5rem)]">
          <Hang as="h1" intro lines={[p.name]} className="max-w-[17em] text-[clamp(2.3rem,5.4vw,6rem)]" />
          <p className="lead mt-8 max-w-[50ch]">{p.summary}</p>
        </div>
      </section>

      <section className="grid gap-x-16 gap-y-7 px-gutter py-16 lg:grid-cols-2 lg:py-40">
        <h2 className="title max-w-[14ch] !text-[clamp(2.2rem,4.2vw,4.2rem)]">{p.headline}</h2>
        <div>
          <p className="lead max-w-[48ch]">{p.body}</p>
          <div className="mt-8 flex gap-3">
            <Link href={`/contact?product=${p.slug}`} className="btn btn-dark max-sm:flex-1 max-sm:!px-3">Ask for a quote</Link>
            <a href={whatsappLink(`Hello Srishti Modular Systems, I would like to know more about ${p.name.toLowerCase()}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-line max-sm:flex-1 max-sm:!px-3">WhatsApp us</a>
          </div>
        </div>
      </section>

      <Photo src={p.images[1].src} alt={p.images[1].alt} strips={6} className="h-[46svh] w-full lg:h-[95svh]" />

      <section className="grid gap-x-16 gap-y-12 px-gutter py-16 lg:grid-cols-2 lg:py-40">
        <div>
          <h2 className="title mb-8">In this range</h2>
          <ul className="grid gap-4 lg:gap-6">
            {p.range.map((r) => <li key={r.name} className="border-t-[3px] border-ink pt-3"><h3 className="text-xl font-medium">{r.name}</h3><p>{r.note}</p></li>)}
          </ul>
        </div>
        {p.specs ? (
          <div className="self-start bg-fog p-7 lg:p-10">
            <h2 className="title mb-8">Specification</h2>
            <dl className="grid gap-5">
              {p.specs.map((s) => <div key={s.label}><dt className="font-medium">{s.label}</dt><dd className="text-lg">{s.value}</dd></div>)}
            </dl>
            <p className="mt-8 text-[0.95rem]">Standard specification. We confirm final sizes and materials in your quotation.</p>
          </div>
        ) : (
          <Photo src={p.images[2].src} alt={p.images[2].alt} sizes="(min-width: 60rem) 46vw, 100vw" className="hidden aspect-[4/5] w-full lg:block" />
        )}
      </section>

      {p.thickness && (
        <section className="bg-fog px-gutter py-16 lg:py-36">
          <h2 className="title mb-12 max-w-[20ch]">Four thicknesses, cut open</h2>
          <PanelThickness />
        </section>
      )}

      <Swipe className="max-lg:pb-14 max-lg:pt-1.5"><div data-swipe className={`swipe gap-1.5 px-gutter lg:grid lg:px-1.5 ${p.thickness ? "lg:pt-1.5" : ""} lg:grid-cols-12`}>
        <Photo src={p.images[2].src} alt={p.images[2].alt} sizes="(min-width: 60rem) 58vw, 100vw" className={`aspect-[4/5] w-[82vw] lg:col-span-7 lg:aspect-auto lg:h-[80svh] lg:w-auto ${p.specs ? "" : "lg:hidden"}`} />
        <Photo src={p.images[3].src} alt={p.images[3].alt} sizes="100vw" className={`aspect-[4/5] w-[82vw] lg:aspect-auto lg:h-[80svh] lg:w-auto ${p.specs ? "lg:col-span-5" : "lg:col-span-12"}`} />
      </div></Swipe>

      <Link href={`/products/${next.slug}`} data-cursor="Open" className="on-dark group relative mt-1.5 block h-[48svh] lg:h-[70svh] overflow-hidden bg-ink text-white focus-visible:-outline-offset-4">
        <Image src={next.images[0].src} alt="" fill sizes="(max-aspect-ratio: 3/2) 75vh, 100vw" className="object-cover opacity-60 transition-[transform,opacity] duration-[1400ms] ease-rail group-hover:scale-105 group-hover:opacity-80" />
        <span className="absolute inset-0 bg-[linear-gradient(to_top,rgb(27_42_53/.8),transparent)]" />
        <span className="absolute inset-x-0 bottom-0 block px-gutter pb-9 lg:pb-14">
          <span className="lead block">Next in the collection</span>
          <span className="title mt-3 block !text-[clamp(2.2rem,5vw,5rem)]">{next.name}</span>
        </span>
      </Link>
    </>
  );
}
