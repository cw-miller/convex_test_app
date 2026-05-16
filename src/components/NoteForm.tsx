"use client";

import { FormEvent, useState } from "react";

interface NoteFormProps {
  initialTitle?: string;
  initialBody?: string;
  onSubmit: (title: string, body: string) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
  isLoading?: boolean;
}

export function NoteForm({
  initialTitle = "",
  initialBody = "",
  onSubmit,
  onCancel,
  submitLabel = "Add Note",
  isLoading = false,
}: NoteFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [body, setBody] = useState(initialBody);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (isLoading) return;
    await onSubmit(title, body);
    if (!initialTitle) {
      setTitle("");
      setBody("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <label htmlFor="title" className="text-xs font-bold uppercase tracking-wider text-stone-400">
          Title
        </label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your note a title..."
          className="w-full rounded-xl border-stone-200 bg-white/50 px-4 py-3 text-base outline-none ring-stone-900/5 transition focus:border-stone-900 focus:bg-white focus:ring-4"
          required
          disabled={isLoading}
        />
      </div>
      <div className="space-y-1">
        <label htmlFor="body" className="text-xs font-bold uppercase tracking-wider text-stone-400">
          Content
        </label>
        <textarea
          id="body"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Write your thoughts..."
          rows={5}
          className="w-full resize-none rounded-xl border-stone-200 bg-white/50 px-4 py-3 text-base outline-none ring-stone-900/5 transition focus:border-stone-900 focus:bg-white focus:ring-4"
          disabled={isLoading}
        />
      </div>
      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={isLoading}
          className="flex h-12 flex-1 items-center justify-center rounded-xl bg-stone-900 text-sm font-bold text-white shadow-lg shadow-stone-200 transition hover:bg-stone-800 disabled:opacity-50"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Saving...
            </span>
          ) : (
            submitLabel
          )}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isLoading}
            className="h-12 px-6 rounded-xl border border-stone-200 bg-white text-sm font-bold text-stone-600 transition hover:bg-stone-50 disabled:opacity-50"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
