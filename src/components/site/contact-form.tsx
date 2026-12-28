"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/field";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { contactSchema, enquiryTypes, type ContactInput, type ContactResponse } from "@/lib/contact-schema";

type Failure = Extract<ContactResponse, { ok: false }>["code"];

const failureText: Record<Failure, string> = {
  not_configured: "Online sending is not available at the moment, so your message has not been sent.",
  delivery_failed: "Something went wrong on our side and your message has not been sent.",
  rate_limited: "Several messages have come from your connection recently, so this one has not been sent. Please try again in a few minutes.",
  invalid: "Some details could not be accepted, so your message has not been sent. Please check the form.",
};

function mailtoFor(v: ContactInput) {
  const body = [v.message, "", v.origin && `From: ${v.origin}`, v.destination && `To: ${v.destination}`, v.cargo && `Cargo: ${v.cargo}`, v.name, v.company, v.phone].filter((l, i) => i < 2 || l).join("\n");
  return `mailto:${site.email}?subject=${encodeURIComponent(`Enquiry: ${v.type}`)}&body=${encodeURIComponent(body)}`;
}

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: ReactNode }) {
  return (
    <div>
      <Label htmlFor={id}>
        {label}
        {optional && <span className="font-normal text-mist"> (optional)</span>}
      </Label>
      <div className="mt-2">{children}</div>
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-base font-medium text-danger">
          <CircleAlert aria-hidden className="mt-1 size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  // A link from the products page names the product.
  const wanted = useSearchParams().get("product");
  const product = products.find((p) => p.id === wanted);
  const [failure, setFailure] = useState<{ code: Failure; mailto: string } | null>(null);
  const [sent, setSent] = useState(false);
  const statusRef = useRef<HTMLDivElement>(null);
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "", company: "", email: "", phone: "", origin: "", destination: "", cargo: "", website: "",
      type: product ? "Product sourcing" : undefined,
      message: product ? `I would like to ask about: ${product.name}\n\nQuantity: \nDetails: ` : "",
    },
  });

  const freight = useWatch({ control, name: "type" }) === "Freight";

  useEffect(() => {
    if (sent || failure) statusRef.current?.focus();
  }, [sent, failure]);

  const onSubmit = handleSubmit(async (values) => {
    setFailure(null);
    let result: ContactResponse;
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      result = (await res.json()) as ContactResponse;
    } catch {
      result = { ok: false, code: "delivery_failed" };
    }
    if (result.ok) {
      reset();
      setSent(true);
    } else {
      setFailure({ code: result.code, mailto: mailtoFor(values) });
    }
  });

  const field = (name: keyof ContactInput) => ({
    id: name,
    ...register(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  if (sent) {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="py-6">
        <CircleCheck aria-hidden className="size-10 text-teal" />
        <h2 className="display-3 mt-4">Your enquiry has been sent</h2>
        <p className="mt-2">Thank you. We will reply to the email address you gave us.</p>
        <Button variant="outline" className="mt-6" onClick={() => setSent(false)}>Send another enquiry</Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate aria-labelledby="form-title" className="grid gap-5">
      {failure && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="rounded-xl border border-danger bg-night/60 p-5">
          <p className="font-semibold text-foam">{failureText[failure.code]}</p>
          <p className="mt-2">
            You can <a className="text-link" href={failure.mailto}>send it by email instead</a> (your message is filled in) or call{" "}
            <a className="text-link" href={site.phone.href}>{site.phone.display}</a>.
          </p>
        </div>
      )}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" error={errors.name?.message}>
          <Input {...field("name")} autoComplete="name" required />
        </Field>
        <Field id="company" label="Company name" optional error={errors.company?.message}>
          <Input {...field("company")} autoComplete="organization" />
        </Field>
        <Field id="email" label="Email address" error={errors.email?.message}>
          <Input {...field("email")} type="email" autoComplete="email" required />
        </Field>
        <Field id="phone" label="Phone number" optional error={errors.phone?.message}>
          <Input {...field("phone")} type="tel" autoComplete="tel" />
        </Field>
      </div>
      <Field id="type" label="What is your enquiry about?" error={errors.type?.message}>
        <Select {...field("type")} defaultValue={product ? "Product sourcing" : ""} required>
          <option value="" disabled>Choose one</option>
          {enquiryTypes.map((t) => <option key={t}>{t}</option>)}
        </Select>
      </Field>
      {freight && (
        <div className="grid gap-5 sm:grid-cols-3">
          <Field id="origin" label="From" optional error={errors.origin?.message}><Input {...field("origin")} placeholder="Town, country" /></Field>
          <Field id="destination" label="To" optional error={errors.destination?.message}><Input {...field("destination")} placeholder="Town, country" /></Field>
          <Field id="cargo" label="Cargo" optional error={errors.cargo?.message}><Input {...field("cargo")} placeholder="Boxes, weight" /></Field>
        </div>
      )}
      <Field id="message" label="Message" error={errors.message?.message}>
        <Textarea {...field("message")} rows={5} required placeholder="For example: the product, quantity, where it comes from and where it needs to go" />
      </Field>
      <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>
      <p className="text-base">
        We use these details only to answer your enquiry. See our{" "}
        <Link href="/privacy-policy" className="text-link">Privacy Policy</Link>.
      </p>
      <div>
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? <><LoaderCircle aria-hidden className="animate-spin" />Sending</> : "Send Enquiry"}
        </Button>
      </div>
    </form>
  );
}
