import Link from "next/link";
import { BodyWord, Filing, MinuteChip, ShareLine } from "@/components/bits";
import { displayDay } from "@/lib/format";

export type NoteRow = {
  id: string;
  satOn: string;
  minutes: number;
  bodyWord: string;
  note: string;
  filing: string;
  shareLine: string;
  user?: { name: string; email: string };
};

export function NoteTable({ notes, base, showPerson }: { notes: NoteRow[]; base: string; showPerson?: boolean }) {
  if (!notes.length) {
    return <p className="muted">No notes in this view yet.</p>;
  }
  return (
    <div className="table-wrap">
      <table className="data">
        <thead>
          <tr>
            <th>Day</th>
            {showPerson ? <th>Person</th> : null}
            <th>Minutes</th>
            <th>Body word</th>
            <th>Note</th>
            <th>Filing</th>
            <th>Share line</th>
          </tr>
        </thead>
        <tbody>
          {notes.map((note) => (
            <tr key={note.id}>
              <td>
                <Link href={`${base}/${note.id}`}>{displayDay(note.satOn)}</Link>
              </td>
              {showPerson ? <td>{note.user?.name}</td> : null}
              <td><MinuteChip minutes={note.minutes} /></td>
              <td><BodyWord word={note.bodyWord} /></td>
              <td>{note.note}</td>
              <td><Filing filing={note.filing} /></td>
              <td><ShareLine line={note.shareLine} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
