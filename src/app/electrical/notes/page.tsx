"use client";

import { useState } from "react";
import Link from "next/link";
import { useAcademy } from "@/components/academy-provider";
import { Button } from "@/components/ui/button";
import { electricalBookmarkHref } from "@/lib/electrical-progress";
import {
  addNote,
  belongsToAcademy,
  deleteBookmark,
  deleteNote,
  upsertNote,
} from "@/lib/progress-actions";

export default function ElectricalNotesPage() {
  const { notes, bookmarks } = useAcademy();
  const electricalNotes = notes.filter((note) => belongsToAcademy(note, "electrical"));
  const electricalBookmarks = bookmarks.filter((bookmark) => belongsToAcademy(bookmark, "electrical"));
  const [body, setBody] = useState("");
  const [editing, setEditing] = useState<string | null>(null);

  return (
    <main className="mx-auto max-w-3xl space-y-6 px-4 py-8">
      <p className="text-sm">
        <Link className="underline" href="/electrical">Back to Electrical Academy</Link>
      </p>
      <h1 className="text-2xl font-semibold">Notes and bookmarks</h1>
      <p className="text-sm text-muted-foreground">
        These stay on this device and are marked as Electrical. A+ notes are a separate list.
      </p>
      <section>
        <h2 className="font-medium">Bookmarks</h2>
        <ul className="mt-2 space-y-1 text-sm">
          {electricalBookmarks.length === 0 ? (
            <li className="text-muted-foreground">None yet. Open a lesson and tap Bookmark.</li>
          ) : (
            electricalBookmarks.map((bookmark) => (
              <li key={bookmark.id} className="flex min-h-11 items-center justify-between gap-2 rounded border px-2">
                <Link className="underline" href={electricalBookmarkHref(bookmark)}>{bookmark.label}</Link>
                <Button size="sm" variant="ghost" className="min-h-11" onClick={() => void deleteBookmark(bookmark.id)}>
                  Remove
                </Button>
              </li>
            ))
          )}
        </ul>
      </section>
      <section className="space-y-3">
        <h2 className="font-medium">Notes</h2>
        <form
          className="space-y-2"
          onSubmit={(event) => {
            event.preventDefault();
            const save = editing
              ? upsertNote({ id: editing, targetType: "lesson", targetId: "inbox", body })
              : addNote("lesson", "inbox", body, "electrical");
            void save.then(() => {
              setBody("");
              setEditing(null);
            });
          }}
        >
          <textarea
            className="min-h-24 w-full rounded-md border bg-background px-3 py-2 text-sm"
            placeholder="Write a study note. It stays on this device."
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
          <Button type="submit" size="sm" className="min-h-11" disabled={!body.trim()}>
            {editing ? "Update note" : "Add note"}
          </Button>
        </form>
        <ul className="space-y-2 text-sm">
          {electricalNotes.length === 0 ? (
            <li className="text-muted-foreground">No electrical notes yet.</li>
          ) : (
            electricalNotes.map((note) => (
              <li key={note.id} className="rounded border p-2">
                <div className="text-xs text-muted-foreground">{note.targetId}</div>
                <p className="whitespace-pre-wrap">{note.body}</p>
                <div className="mt-2 flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="min-h-11"
                    onClick={() => {
                      setEditing(note.id);
                      setBody(note.body);
                    }}
                  >
                    Edit
                  </Button>
                  <Button size="sm" variant="ghost" className="min-h-11" onClick={() => void deleteNote(note.id)}>
                    Delete
                  </Button>
                </div>
              </li>
            ))
          )}
        </ul>
      </section>
    </main>
  );
}
