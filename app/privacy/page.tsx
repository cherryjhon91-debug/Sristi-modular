import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy", description: "How Srishti Modular Systems handles the details you send through this website.", alternates: { canonical: "/privacy" } };

export default function Privacy() {
  return (
    <article className="grid max-w-[68ch] gap-5 px-gutter pb-32 pt-44 text-lg">
      <h1 className="title mb-6 !text-5xl">Privacy</h1>
      <h2 className="text-2xl font-medium">What we collect</h2>
      <p>When you send an enquiry we receive your name, phone number, email address, the product you chose and your message. We use them to reply to you.</p>
      <h2 className="mt-4 text-2xl font-medium">Other services</h2>
      <p>The contact page shows a Google map, and the WhatsApp buttons open WhatsApp. Those companies handle your data under their own policies. This site sets no advertising or tracking cookies of its own.</p>
      <h2 className="mt-4 text-2xl font-medium">Your details</h2>
      <p>To see, correct or delete what you sent us, email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a>.</p>
    </article>
  );
}
