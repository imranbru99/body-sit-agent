"use client";

import { useActionState } from "react";
import { changePassword, updateProfile } from "@/server/account-actions";
import { savePost, saveUser } from "@/server/admin-actions";
import { login, register } from "@/server/auth-actions";
import { sendMessage } from "@/server/contact-actions";
import { saveNote } from "@/server/note-actions";
import { todayKey } from "@/lib/format";
import type { FormState, PersonOption } from "@/lib/types";

const initial: FormState = { error: "" };

function Alert({ error }: { error: string }) {
  if (!error) return null;
  return (
    <p className="note-bad" role="alert">
      {error}
    </p>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <input type="hidden" name="next" value={next} />
      <label>
        Email
        <input name="email" type="email" autoComplete="username" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}

export function RegisterForm() {
  const [state, action, pending] = useActionState(register, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" required minLength={2} maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input name="password" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Opening…" : "Open a ledger"}
      </button>
    </form>
  );
}

export function ContactForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(sendMessage, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={name} required />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={email} required />
      </label>
      <label>
        Subject
        <input name="subject" required minLength={4} maxLength={140} />
      </label>
      <label>
        Message
        <textarea name="message" required minLength={12} maxLength={4000} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Leave a message"}
      </button>
    </form>
  );
}

export function NoteForm({
  note,
  people,
  canChooseOwner,
  defaultDay,
  defaultOwner,
  surface,
}: {
  note?: {
    id: string;
    satOn: string;
    minutes: number;
    bodyWord: string;
    note: string;
    userId: string;
  };
  people: PersonOption[];
  canChooseOwner: boolean;
  defaultDay?: string;
  defaultOwner?: string;
  surface: "desk" | "admin";
}) {
  const [state, action, pending] = useActionState(saveNote, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {note ? <input type="hidden" name="id" value={note.id} /> : null}
      <input type="hidden" name="surface" value={surface} />
      {canChooseOwner ? (
        <label>
          Person
          <select name="ownerId" defaultValue={note?.userId || defaultOwner || ""} required>
            {people.map((person) => (
              <option key={person.id} value={person.id}>
                {person.name} ({person.email})
              </option>
            ))}
          </select>
        </label>
      ) : null}
      <label>
        Day
        <input name="satOn" type="date" required defaultValue={note?.satOn || defaultDay || todayKey()} max={todayKey()} />
      </label>
      <label>
        Minutes
        <input name="minutes" type="number" required min={1} max={240} step={1} defaultValue={note?.minutes ?? 8} />
      </label>
      <label>
        Body word
        <input
          name="bodyWord"
          required
          minLength={2}
          maxLength={32}
          defaultValue={note?.bodyWord || ""}
          autoComplete="off"
          placeholder="Type a body word"
        />
        <span className="muted">You type the word. Body Sit does not offer a list.</span>
      </label>
      <label>
        Note
        <textarea name="note" required minLength={2} maxLength={400} defaultValue={note?.note || ""} />
        <span className="muted">If this note contains the whole word pain, BODY_NOTE also files the share line. It does not suggest treatment.</span>
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save and file"}
      </button>
    </form>
  );
}

export function ProfileForm({ user }: { user: { name: string; phone: string; address: string; email: string } }) {
  const [state, action, pending] = useActionState(updateProfile, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Name
        <input name="name" defaultValue={user.name} required minLength={2} maxLength={80} />
      </label>
      <p className="muted">Email stays {user.email}. Ask the office if it needs to change.</p>
      <label>
        Phone
        <input name="phone" defaultValue={user.phone} maxLength={40} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={user.address} maxLength={180} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      <label>
        Current password
        <input name="current" type="password" autoComplete="current-password" required minLength={8} />
      </label>
      <label>
        New password
        <input name="next" type="password" autoComplete="new-password" required minLength={8} maxLength={72} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Change password"}
      </button>
    </form>
  );
}

export function UserForm({
  user,
  roles,
  actorRole,
}: {
  user?: {
    id: string;
    name: string;
    email: string;
    phone: string;
    address: string;
    roleId: string;
    active: boolean;
    notifyOnNote: boolean;
    roleName: string;
  };
  roles: { id: string; name: string }[];
  actorRole: string;
}) {
  const [state, action, pending] = useActionState(saveUser, initial);
  const staffLocked = actorRole !== "ADMIN";
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {user ? <input type="hidden" name="id" value={user.id} /> : null}
      <label>
        Name
        <input name="name" defaultValue={user?.name || ""} required minLength={2} maxLength={80} />
      </label>
      <label>
        Email
        <input name="email" type="email" defaultValue={user?.email || ""} required />
      </label>
      <label>
        Phone
        <input name="phone" defaultValue={user?.phone || ""} maxLength={40} />
      </label>
      <label>
        Address
        <input name="address" defaultValue={user?.address || ""} maxLength={180} />
      </label>
      {staffLocked ? (
        <>
          <input type="hidden" name="roleId" value={user?.roleId || roles[0]?.id || ""} />
          <p>Role: {user?.roleName || "USER"}. Staff cannot edit roles.</p>
        </>
      ) : (
        <label>
          Role
          <select name="roleId" defaultValue={user?.roleId || roles.find((role) => role.name === "USER")?.id || ""}>
            {roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <label className="check">
        <input type="checkbox" name="active" defaultChecked={user?.active ?? true} />
        <span>Active account</span>
      </label>
      <label className="check">
        <input type="checkbox" name="notifyOnNote" defaultChecked={user?.notifyOnNote ?? true} />
        <span>In-app notice when a share line is filed</span>
      </label>
      <label>
        {user ? "Replacement password" : "Password"}
        <input name="password" type="password" autoComplete="new-password" minLength={8} maxLength={72} required={!user} />
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save account"}
      </button>
    </form>
  );
}

export function PostForm({
  post,
}: {
  post?: { id: string; title: string; slug: string; excerpt: string; content: string; authorName: string; published: boolean };
}) {
  const [state, action, pending] = useActionState(savePost, initial);
  return (
    <form className="fields" action={action}>
      <Alert error={state.error} />
      {post ? <input type="hidden" name="id" value={post.id} /> : null}
      <label>
        Title
        <input name="title" defaultValue={post?.title || ""} required minLength={4} maxLength={140} />
      </label>
      <label>
        Slug
        <input name="slug" defaultValue={post?.slug || ""} maxLength={80} />
      </label>
      <label>
        Excerpt
        <textarea name="excerpt" defaultValue={post?.excerpt || ""} required minLength={12} maxLength={280} />
      </label>
      <label>
        Body
        <textarea name="content" defaultValue={post?.content || ""} required minLength={40} maxLength={20000} />
      </label>
      <label>
        Author name
        <input name="authorName" defaultValue={post?.authorName || ""} maxLength={80} />
      </label>
      <label className="check">
        <input type="checkbox" name="published" defaultChecked={post?.published ?? false} />
        <span>Published</span>
      </label>
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save post"}
      </button>
    </form>
  );
}
