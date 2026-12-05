import { PageIntro } from "@/components/bits";
import { NoteForm } from "@/components/forms";
import { activePeople, canWriteAllNotes } from "@/lib/access";
import { todayKey } from "@/lib/format";
import { requireUser } from "@/server/session";

export const metadata = { title: "New note" };

export default async function NewNotePage() {
  const user = await requireUser();
  const people = canWriteAllNotes(user) ? await activePeople() : [];
  return (
    <div>
      <PageIntro
        kicker="New note"
        title="Minutes and a word you type."
        lede="Saving queues BODY_NOTE. If noteEnabled is on, the filing is written before you return to the note."
      />
      <NoteForm
        people={people}
        canChooseOwner={canWriteAllNotes(user)}
        defaultDay={todayKey()}
        defaultOwner={user.id}
        surface="desk"
      />
    </div>
  );
}
