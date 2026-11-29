export interface ContactValues {
  name: string;
  email: string;
  whatsapp: string;
  service: string;
  budget: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

export const emptyContact: ContactValues = {
  name: "",
  email: "",
  whatsapp: "",
  service: "",
  budget: "",
  message: "",
};

export const MESSAGE_MIN = 20;
export const MESSAGE_MAX = 1000;

/** 0812..., +62812..., 62812..., 812... => 62812... */
export function normalizeWhatsapp(input: string) {
  let digits = input.replace(/\D/g, "");
  if (digits.startsWith("0")) digits = `62${digits.slice(1)}`;
  else if (digits.startsWith("8")) digits = `62${digits}`;
  return digits;
}

export function validateContact(v: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  if (v.name.trim().length < 2) {
    errors.name = "Nama wajib diisi (minimal 2 karakter).";
  }

  if (!v.email.trim()) {
    errors.email = "Email wajib diisi.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) {
    errors.email = "Format email belum benar, contoh: nama@perusahaan.com.";
  }

  if (!v.whatsapp.trim()) {
    errors.whatsapp = "Nomor WhatsApp wajib diisi.";
  } else if (!/^628\d{7,12}$/.test(normalizeWhatsapp(v.whatsapp))) {
    errors.whatsapp = "Masukkan nomor WhatsApp Indonesia yang valid, contoh: 0812xxxxxxxx.";
  }

  if (!v.service) {
    errors.service = "Pilih salah satu layanan.";
  }

  const len = v.message.trim().length;
  if (len < MESSAGE_MIN) {
    errors.message = `Deskripsi proyek minimal ${MESSAGE_MIN} karakter agar kami memahami kebutuhan Anda.`;
  } else if (len > MESSAGE_MAX) {
    errors.message = `Deskripsi proyek maksimal ${MESSAGE_MAX} karakter.`;
  }

  return errors;
}

export function buildMessage(v: ContactValues) {
  const lines = [
    "Halo ACM, saya ingin berdiskusi tentang proyek.",
    "",
    `Nama: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    `WhatsApp: ${normalizeWhatsapp(v.whatsapp)}`,
    `Layanan: ${v.service}`,
  ];
  if (v.budget) lines.push(`Budget: ${v.budget}`);
  lines.push("", "Deskripsi proyek:", v.message.trim());
  return lines.join("\n");
}

export const whatsappLink = (number: string, text?: string) => {
  const n = number.replace(/\D/g, "");
  return text ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : `https://wa.me/${n}`;
};