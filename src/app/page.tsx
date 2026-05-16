"use client";

import { useMutation, useQuery } from "convex/react";
import { useState } from "react";
import { api } from "@/convex/_generated/api";
import type { Id } from "@/convex/_generated/dataModel";
import { NoteCard } from "@/components/NoteCard";
import { NoteForm } from "@/components/NoteForm";
import { ConfirmModal } from "@/components/ConfirmModal";
import { AuthRedirect } from "@/components/AuthRedirect";
import { useSignOut } from "@/hooks/useSignOut";

export default function HomePage() {
  return (
    <AuthRedirect mode="requireAuth">
      <NotesApp />
    </AuthRedirect>
  );
}

function NotesApp() {
  const notes = useQuery(api.notes.list);
  const createNote = useMutation(api.notes.create);
  const updateNote = useMutation(api.notes.update);
  const removeNote = useMutation(api.notes.remove);
  const { signOut, isSigningOut } = useSignOut();

  const [isCreating, setIsCreating] = useState(false);
  const [editingNote, setEditingNote] = useState<{ _id: Id<"notes">; title: string; body: string } | null>(null);
  const [deleteId, setDeleteId] = useState<Id<"notes"> | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loadingAction, setLoadingAction] = useState<"create" | "update" | "delete" | null>(null);

  async function handleCreate(title: string, body: string) {
    setLoadingAction("create");
    setError(null);
    try {
      await createNote({ title, body });
      setIsCreating(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create note");
    } finally {
      setLoadingAction(null);
    }
  }

  async function handleUpdate(title: string, body: string) {
    if (!editingNote) return;
    setLoadingAction("update");
    setError(null);
    try {
      await updateNote({
        noteId: editingNote._id,
        title,
        body,
      });
      setEditingNote(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update note");
    } finally {
      setLoadingAction(null);
    }
  }

  async function handleDeleteConfirm() {
    if (!deleteId) return;
    setLoadingAction("delete");
    setError(null);
    try {
      await removeNote({ noteId: deleteId });
      setDeleteId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not delete note");
    } finally {
      setLoadingAction(null);
    }
  }

  const user = useQuery(api.users.me);

  return (
    <div className="mx-auto min-h-screen max-w-5xl px-6 py-12 lg:py-20">
      <header className="animate-fade-in mb-16 flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {user === undefined ? (
            <div className="h-16 w-16 animate-pulse rounded-3xl bg-stone-100 shadow-lg shadow-stone-200" />
          ) : user?.image ? (
            <img 
              src={user.image} 
              alt={user.name || "User"} 
              className="h-16 w-16 rounded-3xl object-cover shadow-lg shadow-stone-200"
            />
          ) : (
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-stone-900 text-2xl font-bold text-white shadow-lg shadow-stone-200">
              {user?.name?.[0] || user?.email?.[0] || "?"}
            </div>
          )}
          <div>
            {user === undefined ? (
              <>
                <div className="h-10 w-48 animate-pulse rounded-xl bg-stone-100" />
                <div className="mt-2 h-6 w-32 animate-pulse rounded-lg bg-stone-50" />
              </>
            ) : (
              <>
                <h1 className="font-display text-4xl font-black tracking-tight text-stone-900 sm:text-5xl">
                  Hey, {user?.name?.split(" ")[0] || "there"}
                </h1>
                <p className="mt-1 text-lg text-stone-500">
                  {user?.email || "Welcome back to your workspace."}
                </p>
              </>
            )}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsCreating(true)}
            className="flex h-12 items-center gap-2 rounded-2xl bg-stone-900 px-6 text-sm font-bold text-white shadow-lg shadow-stone-200 transition hover:bg-stone-800 active:scale-95"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
            </svg>
            New Note
          </button>
          <button
            type="button"
            disabled={isSigningOut}
            onClick={() => void signOut()}
            className="flex h-12 items-center gap-2 rounded-2xl border border-stone-200 bg-white px-4 text-sm font-bold text-stone-600 transition hover:bg-stone-50 hover:text-red-600 hover:border-red-100 active:scale-95 disabled:opacity-60"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Sign out
          </button>
        </div>

      </header>


      {error && (
        <div className="animate-fade-in mb-8 flex items-center gap-3 rounded-2xl border border-red-100 bg-red-50 p-4 text-red-700">
          <svg className="h-5 w-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {isCreating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-stone-900/20 backdrop-blur-sm" onClick={() => setIsCreating(false)} />
          <div className="animate-fade-in glass relative w-full max-w-xl overflow-hidden rounded-3xl p-8 shadow-2xl">
            <h2 className="font-display mb-6 text-2xl font-bold text-stone-900">Create New Note</h2>
            <NoteForm 
              onSubmit={handleCreate} 
              onCancel={() => setIsCreating(false)} 
              isLoading={loadingAction === "create"}
            />
          </div>
        </div>
      )}

      {editingNote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-stone-900/20 backdrop-blur-sm" onClick={() => setEditingNote(null)} />
          <div className="animate-fade-in glass relative w-full max-w-xl overflow-hidden rounded-3xl p-8 shadow-2xl">
            <h2 className="font-display mb-6 text-2xl font-bold text-stone-900">Edit Note</h2>
            <NoteForm 
              initialTitle={editingNote.title}
              initialBody={editingNote.body}
              onSubmit={handleUpdate} 
              onCancel={() => setEditingNote(null)} 
              submitLabel="Save Changes"
              isLoading={loadingAction === "update"}
            />
          </div>
        </div>
      )}

      <ConfirmModal 
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDeleteConfirm}
        title="Delete Note"
        message="Are you sure you want to delete this note? This action cannot be undone."
        confirmText="Delete"
        variant="danger"
      />

      <main>
        {notes === undefined ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 animate-pulse rounded-3xl bg-stone-100" />
            ))}
          </div>
        ) : notes.length === 0 ? (
          <div className="animate-fade-in flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-stone-200 bg-white/50 py-20 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-stone-50 text-stone-400">
              <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="mt-6 text-lg font-bold text-stone-900">No notes yet</h3>
            <p className="mt-2 text-stone-500">Start capturing your ideas today.</p>
            <button
              onClick={() => setIsCreating(true)}
              className="mt-8 rounded-xl bg-stone-900 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-stone-800"
            >
              Create your first note
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {notes.map((note) => (
              <NoteCard 
                key={note._id} 
                note={note} 
                onEdit={(n) => setEditingNote(n)}
                onDelete={(id) => setDeleteId(id)}
                isDeleting={loadingAction === "delete" && deleteId === note._id}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

