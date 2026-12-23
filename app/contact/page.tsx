import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import EnquiryForm from "@/components/EnquiryForm";
import Hang from "@/components/Hang";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact us",
  description: "Talk to Srishti Modular Systems about office furniture and interiors. Call +91 98490 07770, WhatsApp, email or send an enquiry. S.D. Road, Secunderabad.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <div className="bg-fog">
      <section className="px-gutter pb-9 pt-32 lg:pb-14 lg:pt-48">
        <Hang as="h1" intro className="display-xl" lines={["Let's plan it"]} />
      </section>
      <div className="grid grid-cols-2 gap-3 px-gutter pb-10 lg:hidden">
        <a href={site.phones[0].href} className="btn btn-dark !px-3">Call us</a>
        <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-line !px-3">WhatsApp us</a>
      </div>
      <section className="grid gap-x-20 gap-y-14 px-gutter pb-16 lg:pb-28 lg:grid-cols-[1.6fr_1fr]">
        <div className="relative">
          <Suspense fallback={<div className="h-[40rem]" />}><EnquiryForm /></Suspense>
          <p className="mt-6 max-w-[60ch] text-[0.95rem]">We use these details only to reply to your enquiry. Read our <Link href="/privacy" className="underline">privacy note</Link>.</p>
        </div>
        <address className="grid content-start gap-9 not-italic">
          <div><h2 className="mb-2 font-medium text-slate">Call</h2>{site.phones.map((p) => <a key={p.href} href={p.href} className="title block w-fit !text-[1.7rem] !leading-snug hover:underline">{p.label}</a>)}<p className="mt-1">Ask for {site.contactPerson}</p></div>
          <div><h2 className="mb-3 font-medium text-slate">WhatsApp</h2><a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-dark">Chat on WhatsApp</a></div>
          <div><h2 className="mb-2 font-medium text-slate">Email</h2><a href={`mailto:${site.email}`} className="text-xl hover:underline">{site.email}</a></div>
          <div><h2 className="mb-2 font-medium text-slate">Visit</h2><p className="text-xl">{site.address[0]}<br />{site.address[1]}</p><a href={site.mapLink} target="_blank" rel="noopener noreferrer" className="link mt-3 inline-block font-medium">Get directions</a></div>
        </address>
      </section>
      <iframe title="Map showing Srishti Modular Systems on S.D. Road, Secunderabad" src={site.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="block h-[44svh] lg:h-[60svh] w-full border-0 bg-mist grayscale-[.7]" />
    </div>
  );
}
