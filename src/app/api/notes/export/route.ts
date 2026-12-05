import { NextResponse } from "next/server";
import { canViewNote } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { getSessionUser } from "@/server/session";
import type { Prisma } from "@prisma/client";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required", { status: 401 });
  const url = new URL(request.url);
  const scope = url.searchParams.get("scope") || "own";
  const where: Prisma.BodyNoteWhereInput = {};
  if (scope === "all") {
    if (!can(user, "export.notes") && !can(user, "notes.read.all")) {
      return new NextResponse("Not allowed", { status: 403 });
    }
  } else if (!canViewNote(user, user.id) && !can(user, "notes.read.own")) {
    return new NextResponse("Not allowed", { status: 403 });
  } else {
    where.userId = user.id;
  }
  const rows = await prisma.bodyNote.findMany({
    where,
    include: { user: { select: { name: true, email: true } } },
    orderBy: [{ satOn: "asc" }, { createdAt: "asc" }],
  });
  const csv = toCsv([
    ["person", "email", "sat_on", "minutes", "body_word", "note", "filing", "share_line"],
    ...rows.map((row) => [
      row.user.name,
      row.user.email,
      row.satOn,
      row.minutes,
      row.bodyWord,
      row.note,
      row.filing,
      row.shareLine,
    ]),
  ]);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="body-sit-notes.csv"',
    },
  });
}
