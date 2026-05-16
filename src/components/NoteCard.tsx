"use client";

import { Id } from "@/convex/_generated/dataModel";
import { formatDistanceToNow } from "date-fns";

interface Note {
  _id: Id<"notes">;
  title: string;
  body: string;
  updatedAt: number;
}

interface NoteCardProps {
  note: Note;
  onEdit: (note: Note) => void;
  onDelete: (id: Id<"notes">) => void;
  isDeleting?: boolean;
}

export function NoteCard({ note, onEdit, onDelete, isDeleting = false }: NoteCardProps) {
  // Safe date formatting
  const relativeTime = (() => {
    try {
      return formatDistanceToNow(new Date(note.updatedAt), { addSuffix: true });
    } catch {
      return "recently";
    }
  })();

  return (
    <article className="glass group relative overflow-hidden rounded-3xl p-6 shadow-premium transition-all duration-300 hover:shadow-premium-hover hover:-translate-y-1">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-stone-200 via-stone-400 to-stone-200 opacity-0 transition-opacity group-hover:opacity-100" />
      
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h3 className="font-display text-lg font-bold text-stone-900 group-hover:text-stone-950 transition-colors line-clamp-2">
            {note.title}
          </h3>
          <p className="mt-1 text-xs font-medium text-stone-400 uppercase tracking-wider">
            {relativeTime}
          </p>
        </div>
      </div>

      <div className="mt-4">
        {note.body ? (
          <p className="text-stone-600 line-clamp-4 text-sm leading-relaxed whitespace-pre-wrap">
            {note.body}
          </p>
        ) : (
          <p className="text-stone-300 italic text-sm">No content</p>
        )}
      </div>

      <div className="mt-6 flex items-center gap-2 opacity-0 transition-all duration-300 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
        <button
          onClick={() => onEdit(note)}
          className="flex flex-1 items-center justify-center rounded-xl border border-stone-200 bg-white/50 px-3 py-2 text-xs font-bold text-stone-600 backdrop-blur-md transition hover:bg-white hover:text-stone-900"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(note._id)}
          disabled={isDeleting}
          className="flex flex-1 items-center justify-center rounded-xl border border-red-100 bg-red-50/50 px-3 py-2 text-xs font-bold text-red-600 backdrop-blur-md transition hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
        >
          {isDeleting ? "..." : "Delete"}
        </button>
      </div>
    </article>
  );
}
