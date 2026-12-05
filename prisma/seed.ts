import bcrypt from "bcryptjs";
import { prisma } from "../src/lib/db";
import { containsPainWord, SHARE_LINE } from "../src/lib/filing";
import { enqueueBodyNote, processDueJobs } from "../src/lib/jobs";
import { PERMISSIONS, STAFF_EXCLUDED, USER_PERMISSIONS } from "../src/lib/permissions";

function article(blocks: string[]) {
  return blocks.join("\n\n");
}

async function main() {
  await prisma.job.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.bodyNote.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.rolePermission.deleteMany();
  await prisma.user.deleteMany();
  await prisma.permission.deleteMany();
  await prisma.role.deleteMany();
  await prisma.mediaAsset.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.testimonial.deleteMany();
  await prisma.pricingPlan.deleteMany();

  const permissionRows = [];
  for (const item of PERMISSIONS) {
    permissionRows.push(await prisma.permission.create({ data: item }));
  }
  const excluded = new Set<string>(STAFF_EXCLUDED);
  const userKeys = new Set<string>(USER_PERMISSIONS);

  const adminRole = await prisma.role.create({
    data: {
      name: "ADMIN",
      description: "Full control of this Body Sit install, including role permissions, account deletion, the noteEnabled flag, and every note.",
    },
  });
  const staffRole = await prisma.role.create({
    data: {
      name: "STAFF",
      description: "Office desk. Read notes, run BODY_NOTE, and edit the journal. Cannot edit roles or delete users.",
    },
  });
  const userRole = await prisma.role.create({
    data: {
      name: "USER",
      description: "Personal ledger. Store minutes and a body word you type.",
    },
  });

  await prisma.rolePermission.createMany({
    data: permissionRows.map((permission) => ({ roleId: adminRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => !excluded.has(permission.key))
      .map((permission) => ({ roleId: staffRole.id, permissionId: permission.id })),
  });
  await prisma.rolePermission.createMany({
    data: permissionRows
      .filter((permission) => userKeys.has(permission.key))
      .map((permission) => ({ roleId: userRole.id, permissionId: permission.id })),
  });

  const staffPerms = await prisma.rolePermission.findMany({
    where: { roleId: staffRole.id },
    include: { permission: true },
  });
  const staffKeys = new Set(staffPerms.map((row) => row.permission.key));
  if (staffKeys.has("users.delete") || staffKeys.has("roles.write")) {
    throw new Error("Staff must not hold role edit or user delete.");
  }

  const [adminHash, staffHash, userHash] = await Promise.all([
    bcrypt.hash("Admin12345!", 10),
    bcrypt.hash("Staff12345!", 10),
    bcrypt.hash("User12345!", 10),
  ]);

  const admin = await prisma.user.create({
    data: {
      email: "admin@bodysit.test",
      passwordHash: adminHash,
      name: "Hana Voss",
      phone: "503-555-0188",
      address: "14 Linen Yard, Desk 2",
      roleId: adminRole.id,
    },
  });
  await prisma.user.create({
    data: {
      email: "staff@bodysit.test",
      passwordHash: staffHash,
      name: "Jules Okonkwo",
      phone: "503-555-0174",
      address: "14 Linen Yard, Desk 4",
      roleId: staffRole.id,
    },
  });
  const member = await prisma.user.create({
    data: {
      email: "user@bodysit.test",
      passwordHash: userHash,
      name: "Mara Ellison",
      phone: "503-555-0116",
      address: "9 Olive Walk",
      roleId: userRole.id,
      notifyOnNote: true,
    },
  });

  if (containsPainWord("tight after the desk")) {
    throw new Error("The desk note must not match the whole word pain.");
  }
  if (!containsPainWord("pain on the stair")) {
    throw new Error("The stair note must match the whole word pain.");
  }
  if (containsPainWord("painful after the desk") || containsPainWord("painless")) {
    throw new Error("painful and painless must not match the whole word pain.");
  }

  await prisma.setting.createMany({
    data: [
      { key: "companyName", value: "Body Sit" },
      { key: "supportEmail", value: "desk@bodysit.test" },
      { key: "ledgerName", value: "Linen ledger" },
      { key: "noteEnabled", value: "false" },
    ],
  });

  const shoulder = await prisma.bodyNote.create({
    data: {
      userId: member.id,
      satOn: "2026-12-03",
      minutes: 8,
      bodyWord: "shoulder",
      note: "tight after the desk",
      filing: "",
      shareLine: "",
    },
  });
  const knee = await prisma.bodyNote.create({
    data: {
      userId: member.id,
      satOn: "2026-12-04",
      minutes: 6,
      bodyWord: "knee",
      note: "pain on the stair",
      filing: "",
      shareLine: "",
    },
  });

  await enqueueBodyNote(admin.id, { noteId: shoulder.id });
  await enqueueBodyNote(admin.id, { noteId: knee.id });
  const skippedRun = await processDueJobs();
  if (skippedRun.skipped !== 2) {
    throw new Error(`Seed expected two skips while noteEnabled is off. Skipped ${skippedRun.skipped}.`);
  }
  const untouched = await prisma.bodyNote.findMany({ where: { userId: member.id } });
  if (untouched.some((note) => note.filing || note.shareLine)) {
    throw new Error("A skip must leave the filing and the share line empty.");
  }

  await prisma.setting.update({ where: { key: "noteEnabled" }, data: { value: "true" } });
  await enqueueBodyNote(admin.id, { noteId: shoulder.id });
  await enqueueBodyNote(admin.id, { noteId: knee.id });
  const filedRun = await processDueJobs();
  if (filedRun.completed !== 2) {
    throw new Error(`Seed expected two filed notes. Completed ${filedRun.completed}.`);
  }

  const filedShoulder = await prisma.bodyNote.findUnique({ where: { id: shoulder.id } });
  const filedKnee = await prisma.bodyNote.findUnique({ where: { id: knee.id } });
  if (!filedShoulder || filedShoulder.filing !== "8 minutes, shoulder" || filedShoulder.shareLine !== "") {
    throw new Error("Shoulder note must file 8 minutes, shoulder with no share line.");
  }
  if (!filedKnee || filedKnee.filing !== "6 minutes, knee" || filedKnee.shareLine !== SHARE_LINE) {
    throw new Error("Knee note must file 6 minutes, knee and the share line.");
  }
  const notices = await prisma.notification.count({ where: { userId: member.id, title: SHARE_LINE } });
  if (notices !== 1) {
    throw new Error(`Expected one share-line notice for the knee note. Found ${notices}.`);
  }

  await prisma.blogPost.create({
    data: {
      slug: "minutes-and-the-word-you-type",
      title: "Minutes and the word you type",
      excerpt: "Body Sit stores a number of minutes and a body word. The word is typed. It is not chosen from a menu.",
      authorName: "Hana Voss",
      published: true,
      publishedAt: new Date("2026-11-12T15:00:00.000Z"),
      content: article([
        "A sitting counter adds one each time you sit down. Body Sit does not do that. A note on this ledger holds minutes, a body word, and a short line you write yourself. Eight minutes with the word shoulder is a different record from six minutes with the word knee.",
        "The body word is typed. Shoulder and knee appear in the examples because those are the words on the seeded notes, not because the desk offers a list. You can type wrist, jaw, or lower back. Letters, spaces, apostrophes, and hyphens are accepted. The filing keeps the spelling you saved.",
        "The olive chip shows the minutes on linen. In the dark theme the ground deepens and the chip stays olive. The chip is a label for the number. It is not a score.",
        "BODY_NOTE writes the filing when noteEnabled is on. The line for the desk example is 8 minutes, shoulder. The line for the stair example is 6 minutes, knee. You do not type that filing yourself.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "pain-has-to-be-the-whole-word",
      title: "Pain has to be the whole word",
      excerpt: "The share line is filed only when the note contains pain as its own word. Nearby words do not count.",
      authorName: "Hana Voss",
      published: true,
      publishedAt: new Date("2026-11-20T15:00:00.000Z"),
      content: article([
        "BODY_NOTE always files the minutes and the body word when the flag is on. It adds one more sentence only when the note contains the whole word pain. The match ignores case. Pain, pain, and PAIN are the same word when they stand alone.",
        "tight after the desk has no pain word, so the share line stays empty. pain on the stair contains the whole word, so the share line is present. The sentence is Share this note with a clinician.",
        "painful is a different word. painless is a different word. A note that says painful after the desk does not receive the share line. The letters have to be bounded, the way a word is bounded in a sentence.",
        "When noteEnabled is off, the same notes produce a skipped job. The filing is not written, and a share line that was already stored is left as it was. Turning the flag back on lets a later job look at the notes again.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "the-share-line-is-not-a-plan",
      title: "The share line is not a plan",
      excerpt: "The only clinical sentence on Body Sit asks you to share the note. It does not suggest treatment.",
      authorName: "Jules Okonkwo",
      published: true,
      publishedAt: new Date("2026-11-28T15:00:00.000Z"),
      content: article([
        "Share this note with a clinician. That is the whole sentence. It appears beside the filing when the note contains the whole word pain. It does not name a next step, a product, or a routine.",
        "A body word is not a diagnosis. Minutes are not a grade. Two people can type knee and mean different afternoons. The ledger stores the spelling and the number. A clinician makes any medical judgment.",
        "Staff can run the queue and edit notes. Staff cannot edit roles and cannot delete users. Those refusals live in the server actions, so a crafted form still fails.",
        "If you want the note read by a person, the share line is the reminder to share it. Body Sit does not suggest treatment.",
      ]),
    },
  });

  await prisma.blogPost.create({
    data: {
      slug: "a-chip-is-not-a-score",
      title: "A chip is not a score",
      excerpt: "Draft notes for the desk about why the olive chip stays a label.",
      authorName: "Hana Voss",
      published: false,
      publishedAt: new Date("2026-12-01T15:00:00.000Z"),
      content: article([
        "This draft stays off the public journal. The olive chip shows minutes. A larger number is not a better day, and a smaller number is not a worse one.",
        "The public posts already say the chip is a label. This draft is here so the office can see an unpublished row.",
      ]),
    },
  });

  await prisma.testimonial.createMany({
    data: [
      {
        name: "Idris Holm",
        role: "Studio archivist",
        quote: "I type the body word myself. The olive chip is only the minutes I entered.",
        sortOrder: 1,
      },
      {
        name: "Nia Patel",
        role: "Library desk",
        quote: "The stair note had the word pain, so the share line appeared. The desk note did not.",
        sortOrder: 2,
      },
      {
        name: "Evan Cho",
        role: "Night editor",
        quote: "I switch to the dark theme after closing. The minute chip stays olive on the deep linen ground.",
        sortOrder: 3,
      },
    ],
  });

  await prisma.pricingPlan.createMany({
    data: [
      {
        name: "Personal linen",
        price: "$0",
        period: "month",
        description: "One person and the notes they write. A label, not a charge.",
        features: "Your minutes and body words\nCSV of your rows\nDark and light\nNo card is charged",
        sortOrder: 1,
      },
      {
        name: "Office olive",
        price: "$24",
        period: "month",
        description: "A staff desk that can run BODY_NOTE. Still a label. This install does not check out.",
        features: "Run the job queue\nnoteEnabled stays an office flag\nStaff cannot edit roles\nStaff cannot delete users",
        highlighted: true,
        sortOrder: 2,
      },
      {
        name: "Install",
        price: "Ask",
        period: "year",
        description: "An admin keeps the audit, the journal, and the full CSV.",
        features: "Every note in one CSV\nRole permissions\nJournal and plan labels\nNo checkout on this install",
        sortOrder: 3,
      },
    ],
  });

  await prisma.mediaAsset.createMany({
    data: [
      {
        name: "Olive minute chip",
        path: "marks/olive-minute-chip.svg",
        mime: "image/svg+xml",
        note: "The eight-minute chip used as the home mark. This row is a register entry, not an uploaded file.",
      },
      {
        name: "Linen ground",
        path: "marks/linen-ground.txt",
        mime: "text/plain",
        note: "The light ground is warm linen. The dark ground is a deep linen brown.",
      },
    ],
  });

  await prisma.contactMessage.create({
    data: {
      name: "Soren Hale",
      email: "soren@linenmail.test",
      subject: "Whole word question",
      message: "I wrote painful in a note and I want to confirm that word does not file the share line. I am not asking for a plan.",
    },
  });

  const flag = await prisma.setting.findUnique({ where: { key: "noteEnabled" } });
  console.log(
    `Seeded Body Sit. Shoulder filing "${filedShoulder.filing}" share "${filedShoulder.shareLine}". Knee filing "${filedKnee.filing}" share "${filedKnee.shareLine}". noteEnabled=${flag?.value}.`,
  );
}

main()
  .catch((error) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
