"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { enquirySchema, fieldErrors, requirements } from "@/lib/enquiry";
import { getProduct } from "@/lib/products";
import { site, whatsappLink } from "@/lib/site";

type State = { kind: "idle" | "sending" } | { kind: "sent"; reference?: string } | { kind: "error"; text: string };

export default function EnquiryForm() {
  const params = useSearchParams();
  const product = getProduct(params.get("product") ?? "");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<State>({ kind: "idle" });

  useEffect(() => { if (state.kind === "sent") done.current?.focus(); }, [state.kind]);

  const values = () => Object.fromEntries(new FormData(form.current!)) as Record<string, string>;
  const showErrors = (e: Record<string, string>) => {
    setErrors(e);
    const first = Object.keys(e)[0];
    if (first) (form.current!.elements.namedItem(first) as HTMLElement | null)?.focus();
  };

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (state.kind === "sending") return;
    const v = values();
    const check = enquirySchema.safeParse(v);
    if (!check.success) { setState({ kind: "idle" }); return showErrors(fieldErrors(check.error)); }
    setErrors({});
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v), signal: AbortSignal.timeout(30_000) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) return setState({ kind: "sent", reference: data.reference });
      if (data.fields) showErrors(data.fields);
      setState({ kind: "error", text: data.error ?? "Your enquiry could not be sent. Try again, or call us." });
    } catch {
      setState({ kind: "error", text: "Your enquiry could not be sent. Check your connection and try again." });
    }
  }

  const viaWhatsApp = () => {
    const v = values();
    const text = ["Hello Srishti Modular Systems,", v.message, v.requirement && `Requirement: ${v.requirement}`, v.name && `Name: ${v.name}`].filter(Boolean).join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  if (state.kind === "sent")
    return (
      <div ref={done} tabIndex={-1} role="status" className="border-t-[6px] border-ink bg-white p-8 outline-none lg:p-12">
        <h2 className="title">Enquiry sent</h2>
        <p className="lead mt-4 max-w-[40ch]">Thank you. We have your details and will contact you by phone or email.</p>
        {state.reference && <p className="mt-4">Your reference is <strong className="font-semibold">{state.reference}</strong>.</p>}
        <button type="button" className="btn btn-dark mt-8" onClick={() => setState({ kind: "idle" })}>Send another enquiry</button>
      </div>
    );

  const field = (name: string) => ({ id: name, name, className: "field", "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `${name}-error` : undefined });
  const Err = ({ name }: { name: string }) => (errors[name] ? <p id={`${name}-error`} className="mt-1.5 text-[0.95rem] text-[#a3301f]">{errors[name]}</p> : null);
  const label = "mb-1.5 block font-medium";

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
      <div><label htmlFor="name" className={label}>Name</label><input {...field("name")} autoComplete="name" required />{Err({ name: "name" })}</div>
      <div><label htmlFor="phone" className={label}>Phone number</label><input {...field("phone")} type="tel" inputMode="tel" autoComplete="tel" required />{Err({ name: "phone" })}</div>
      <div><label htmlFor="email" className={label}>Email</label><input {...field("email")} type="email" inputMode="email" autoCapitalize="none" autoComplete="email" required />{Err({ name: "email" })}</div>
      <div>
        <label htmlFor="requirement" className={label}>What do you need?</label>
        <select {...field("requirement")} defaultValue={product?.name ?? ""} required>
          <option value="" disabled>Choose a product or service</option>
          {requirements.map((r) => <option key={r}>{r}</option>)}
        </select>
        {Err({ name: "requirement" })}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className={label}>Message</label>
        <textarea {...field("message")} rows={6} required placeholder="Location, number of people, room sizes, and when you need it" />
        {Err({ name: "message" })}
      </div>
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="flex items-center gap-3 max-sm:flex-col max-sm:items-stretch sm:col-span-2">
        <button className="btn btn-dark" disabled={state.kind === "sending"}>{state.kind === "sending" ? "Sending enquiry" : "Send enquiry"}</button>
        <button type="button" onClick={viaWhatsApp} className="btn btn-line">Send on WhatsApp</button>
      </div>
      <p role="alert" className="text-[#a3301f] empty:hidden sm:col-span-2">{state.kind === "error" ? <>{state.text} <a className="underline" href={site.phones[0].href}>{site.phones[0].label}</a></> : null}</p>
    </form>
  );
}
