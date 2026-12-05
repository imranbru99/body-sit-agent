import { PageIntro } from "@/components/bits";
import { NoteForm } from "@/components/forms";
import { activePeople } from "@/lib/access";
import { todayKey } from "@/lib/format";
import { requirePermission } from "@/server/session";

export const metadata = { title: "New office note" };

export default async function AdminNewNotePage() {
  const actor = await requirePermission("notes.write.all");
  const people = await activePeople();
  return (
    <div>
      <PageIntro kicker="Office note" title="File minutes for someone." lede="The note belongs to the person you choose. BODY_NOTE still applies the whole-word rule." />
      <NoteForm people={people} canChooseOwner defaultDay={todayKey()} defaultOwner={actor.id} surface="admin" />
    </div>
  );
}
