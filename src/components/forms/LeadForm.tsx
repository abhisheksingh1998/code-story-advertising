"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  compact?: boolean;
  className?: string;
};

export default function LeadForm({ compact = false, className }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    await new Promise((r) => setTimeout(r, 900));
    setStatus("done");
    (e.target as HTMLFormElement).reset();
  }

  if (status === "done") {
    return (
      <div
        className={cn(
          "border border-blood/40 bg-blood/10 p-8 text-center",
          className
        )}
      >
        <CheckCircle2 className="mx-auto text-blood-bright mb-3" size={32} />
        <h3 className="font-display text-xl font-semibold">Message received</h3>
        <p className="text-muted text-sm mt-2">
          Our team will get back within one business day.
        </p>
        <button
          type="button"
          className="btn-ghost mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={cn("space-y-4", className)}
      noValidate
    >
      <div className={cn("grid gap-4", !compact && "md:grid-cols-2")}>
        <Field label="Full name" name="name" required placeholder="Your name" />
        <Field
          label="Work email"
          name="email"
          type="email"
          required
          placeholder="you@company.com"
        />
      </div>
      {!compact ? (
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Phone" name="phone" type="tel" placeholder="+91 ..." />
          <Field label="Company" name="company" placeholder="Brand / company" />
        </div>
      ) : null}
      <div>
        <label className="block text-xs uppercase tracking-wider text-muted mb-2">
          Service interest
        </label>
        <select
          name="service"
          className="w-full bg-surface-2 border border-border px-4 py-3 text-sm outline-none focus:border-blood transition-colors"
          defaultValue=""
        >
          <option value="" disabled>
            Select a service
          </option>
          <option>Brand Strategy</option>
          <option>Performance Marketing</option>
          <option>Social Media</option>
          <option>SEO & Content</option>
          <option>Web Experience</option>
          <option>Creative & Video</option>
          <option>Influencer Marketing</option>
          <option>Marketing Automation</option>
          <option>Not sure yet</option>
        </select>
      </div>
      <div>
        <label className="block text-xs uppercase tracking-wider text-muted mb-2">
          How can we help?
        </label>
        <textarea
          name="message"
          required
          rows={compact ? 3 : 5}
          placeholder="Tell us about your goals..."
          className="w-full bg-surface-2 border border-border px-4 py-3 text-sm outline-none focus:border-blood transition-colors resize-y"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary w-full md:w-auto disabled:opacity-70"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="animate-spin" size={16} /> Sending…
          </>
        ) : (
          "Send inquiry"
        )}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-wider text-muted mb-2">
        {label}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full bg-surface-2 border border-border px-4 py-3 text-sm outline-none focus:border-blood transition-colors"
      />
    </div>
  );
}
