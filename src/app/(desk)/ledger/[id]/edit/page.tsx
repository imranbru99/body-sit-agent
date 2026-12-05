import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { NoteForm } from "@/components/forms";
import { activePeople, canEditNote, canViewNote, canWriteAllNotes } from "@/lib/access";
import { prisma } from "@/lib/db";
import { requireUser } from "@/server/session";

export const metadata = { title: "Edit note" };

export default async function EditNotePage({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const note = await prisma.bodyNote.findUnique({ where: { id } });
  if (!note || !canViewNote(user, note.userId)) notFound();
  if (!canEditNote(user, note.userId)) notFound();
  const people = canWriteAllNotes(user) ? await activePeople() : [];
  return (
    <div>
      <PageIntro
        kicker="Edit"
        title="Change the minutes, the word, or the note."
        lede="Saving runs BODY_NOTE again. A pain word that arrives files the share line. A pain word that leaves clears it."
      />
      <NoteForm note={note} people={people} canChooseOwner={canWriteAllNotes(user)} surface="desk" />
    </div>
  );
}
