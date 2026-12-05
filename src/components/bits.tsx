import Link from "next/link";
import { SHARE_LINE } from "@/lib/filing";

export function Logo() {
  return (
    <Link href="/" className="brand-lock">
      <span className="mark" aria-hidden="true">8</span>
      Body Sit
    </Link>
  );
}

export function PageIntro({ kicker, title, lede }: { kicker: string; title: string; lede?: string }) {
  return (
    <header className="intro">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      {lede ? <p className="lede">{lede}</p> : null}
    </header>
  );
}

export function Flash({
  saved,
  error,
  processed,
  completed,
  skipped,
  failed,
}: {
  saved?: string;
  error?: string;
  processed?: string;
  completed?: string;
  skipped?: string;
  failed?: string;
}) {
  if (error === "confirm") return <p className="note-bad" role="alert">Tick the confirm box before removing a row.</p>;
  if (error === "self") return <p className="note-bad" role="alert">You cannot delete the account you are signed in with.</p>;
  if (error === "last-admin") return <p className="note-bad" role="alert">Keep at least one admin account.</p>;
  if (error === "description") return <p className="note-bad" role="alert">Write a longer role description.</p>;
  if (error === "admin-lock") {
    return <p className="note-bad" role="alert">The admin role keeps delete-account and edit-role permissions.</p>;
  }
  if (error === "staff-lock") {
    return <p className="note-bad" role="alert">Staff cannot edit roles and cannot delete users. Those permissions stay off the staff role.</p>;
  }
  if (error === "email") return <p className="note-bad" role="alert">Enter a valid support email.</p>;
  if (error === "person") return <p className="note-bad" role="alert">Choose an active person, or a note that still exists.</p>;
  if (error === "fields") return <p className="note-bad" role="alert">Check the required fields.</p>;
  if (saved === "queued") return <p className="note-ok" role="status">That BODY_NOTE job is already waiting.</p>;
  if (saved && processed) {
    return (
      <p className="note-ok" role="status">
        Processed {processed}. Completed {completed || "0"}. Skipped {skipped || "0"}. Failed {failed || "0"}.
      </p>
    );
  }
  if (saved) return <p className="note-ok" role="status">Saved.</p>;
  return null;
}

export function MinuteChip({ minutes }: { minutes: number }) {
  const unit = minutes === 1 ? "minute" : "minutes";
  return (
    <span className="minute-chip">
      <b>{minutes}</b>
      <span>{unit}</span>
    </span>
  );
}

export function BodyWord({ word }: { word: string }) {
  return <span className="word-tag">{word}</span>;
}

export function ShareLine({ line }: { line: string }) {
  if (!line) return <span className="muted">No share line</span>;
  if (line === SHARE_LINE) return <strong>{line}</strong>;
  return <span>{line}</span>;
}

export function Filing({ filing }: { filing: string }) {
  if (!filing) return <span className="muted">Waiting for BODY_NOTE</span>;
  return <span>{filing}</span>;
}

export function Prose({ text }: { text: string }) {
  const paragraphs = text.split(/\n\n+/).map((paragraph) => paragraph.trim()).filter(Boolean);
  return (
    <div className="prose">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}
