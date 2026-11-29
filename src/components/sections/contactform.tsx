"use client";

import { useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { company } from "@/data/company";
import { budgetOptions, otherServiceLabel } from "@/data/contact";
import {
  MESSAGE_MAX,
  buildMessage,
  emptyContact,
  validateContact,
  whatsappLink,
  type ContactErrors,
  type ContactValues,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status = "idle" | "sent" | "manual";

const control =
  "w-full border-b bg-transparent py-3 text-lg outline-none transition-colors placeholder:text-muted/50 focus:border-lime [&>option]:bg-charcoal";

function Field({
  id,
  label,
  optional,
  error,
  children,
}: {
  id: string;
  label: string;
  optional?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-eyebrow text-lime">
        {label}
        {optional && <span className="ml-2 normal-case tracking-normal text-muted">(opsional)</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-[#ff7b7b]">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm({ serviceOptions }: { serviceOptions: string[] }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<ContactValues>(emptyContact);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [composed, setComposed] = useState("");
  const [copied, setCopied] = useState(false);

  const hasWhatsapp = company.contact.whatsapp.replace(/\D/g, "").length > 0;

  const onChange =
    (key: keyof ContactValues) =>
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [key]: e.target.value }));
      if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
    };

  const props = (key: keyof ContactValues) => ({
    id: key,
    name: key,
    value: values[key],
    onChange: onChange(key),
    "aria-invalid": errors[key] ? (true as const) : undefined,
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
    className: cn(control, errors[key] ? "border-[#ff7b7b]" : "border-line"),
  });

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);

    const firstKey = Object.keys(found)[0];
    if (firstKey) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      setStatus("idle");
      return;
    }

    const text = buildMessage(values);
    setComposed(text);
    if (hasWhatsapp) {
      window.open(whatsappLink(company.contact.whatsapp, text), "_blank", "noopener,noreferrer");
      setStatus("sent");
    } else {
      setStatus("manual");
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(composed);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard diblokir: pengguna masih bisa menyalin manual dari kotak teks */
    }
  };

  return (
    <div>
      <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-8">
        <Field id="name" label="Nama" error={errors.name}>
          <input type="text" autoComplete="name" placeholder="Nama Anda" {...props("name")} />
        </Field>

        <div className="grid gap-8 md:grid-cols-2">
          <Field id="email" label="Email" error={errors.email}>
            <input
              type="email"
              autoComplete="email"
              placeholder="nama@perusahaan.com"
              {...props("email")}
            />
          </Field>
          <Field id="whatsapp" label="Nomor WhatsApp" error={errors.whatsapp}>
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="0812xxxxxxxx"
              {...props("whatsapp")}
            />
          </Field>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <Field id="service" label="Layanan" error={errors.service}>
            <select {...props("service")}>
              <option value="">Pilih layanan</option>
               {serviceOptions.map((title) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
              <option value={otherServiceLabel}>{otherServiceLabel}</option>
            </select>
          </Field>
          <Field id="budget" label="Budget" optional error={errors.budget}>
            <select {...props("budget")}>
              <option value="">Pilih rentang budget</option>
              {budgetOptions.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field id="message" label="Deskripsi proyek" error={errors.message}>
          <textarea
            rows={5}
            placeholder="Ceritakan tujuan, target, dan kebutuhan proyek Anda."
            {...props("message")}
          />
          <p className="mt-2 text-right text-xs text-muted">
            {values.message.trim().length}/{MESSAGE_MAX}
          </p>
        </Field>

        <button
          type="submit"
          data-cursor
          className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-4 font-heading text-sm font-medium uppercase tracking-wide text-charcoal transition-colors duration-300 hover:bg-offwhite"
        >
          {hasWhatsapp ? "Kirim via WhatsApp" : "Susun Pesan"}
        </button>
      </form>

      <div aria-live="polite" className="mt-8">
        {status === "sent" && (
          <p className="border border-lime p-5 text-sm">
            WhatsApp dibuka di tab baru dengan pesan yang sudah terisi. Tekan kirim di sana untuk
            menyelesaikan. Jika tab tidak terbuka, izinkan pop-up untuk situs ini lalu coba lagi.
          </p>
        )}

        {status === "manual" && (
          <div className="space-y-4 border border-line p-5 text-sm">
            <p className="text-[#ffd479]">
              Nomor WhatsApp perusahaan belum diisi di src/data/company.ts, jadi pesan belum bisa
              dikirim otomatis. Salin pesan di bawah dan kirim secara manual.
            </p>
            <textarea
              readOnly
              rows={9}
              value={composed}
              aria-label="Pesan yang sudah disusun"
              className="w-full border border-line bg-transparent p-3"
            />
            <button
              type="button"
              onClick={copy}
              className="rounded-full border border-line px-5 py-2 font-heading text-xs uppercase tracking-wide transition-colors hover:border-lime hover:text-lime"
            >
              {copied ? "Tersalin" : "Salin pesan"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}