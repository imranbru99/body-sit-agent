export const BODY_NOTE = "BODY_NOTE";
export const SHARE_LINE = "Share this note with a clinician.";

const PAIN_WORD = /\bpain\b/i;

export function containsPainWord(note: string) {
  return PAIN_WORD.test(note);
}

export function filingLine(minutes: number, bodyWord: string) {
  const count = Math.trunc(minutes);
  const unit = count === 1 ? "minute" : "minutes";
  return `${count} ${unit}, ${bodyWord.trim()}`;
}

export function linesFor(minutes: number, bodyWord: string, note: string) {
  return {
    filing: filingLine(minutes, bodyWord),
    shareLine: containsPainWord(note) ? SHARE_LINE : "",
  };
}
