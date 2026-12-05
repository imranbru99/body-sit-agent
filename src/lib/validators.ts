import { isDayKey, todayKey } from "@/lib/format";

export type NoteInput = {
  satOn: string;
  minutes: number;
  bodyWord: string;
  note: string;
};

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "").trim().toLowerCase();
}

export function validEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "").trim().slice(0, max);
}

export function cleanBodyWord(value: string) {
  return value.trim().replace(/\s+/g, " ");
}

export function parseNote(formData: FormData): { ok: true; data: NoteInput } | { ok: false; error: string } {
  const satOn = String(formData.get("satOn") || "").trim();
  const minutesRaw = String(formData.get("minutes") || "").trim();
  const bodyWord = cleanBodyWord(String(formData.get("bodyWord") || ""));
  const note = cleanText(formData.get("note"), 400);

  if (!isDayKey(satOn)) return { ok: false, error: "Choose a real calendar day." };
  if (satOn > todayKey()) return { ok: false, error: "A note cannot be dated in the future." };
  if (!/^\d+$/.test(minutesRaw)) return { ok: false, error: "Enter whole minutes." };
  const minutes = Number(minutesRaw);
  if (minutes < 1 || minutes > 240) return { ok: false, error: "Minutes must be from 1 to 240." };
  if (bodyWord.length < 2 || bodyWord.length > 32 || !/^[A-Za-z][A-Za-z' -]*$/.test(bodyWord)) {
    return {
      ok: false,
      error: "Type a body word with letters. Shoulder and knee are examples. Body Sit does not keep a menu of words.",
    };
  }
  if (note.length < 2) return { ok: false, error: "Write the note that belongs with those minutes." };
  return { ok: true, data: { satOn, minutes, bodyWord, note } };
}

export function slugify(value: string) {
  const slug = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
  return slug || "note";
}

export function safeNext(value: FormDataEntryValue | null) {
  if (typeof value !== "string") return "/dashboard";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\") || value.includes("://")) {
    return "/dashboard";
  }
  return value;
}

export function noteSurface(value: FormDataEntryValue | null) {
  return String(value || "") === "admin" ? "admin" : "desk";
}
