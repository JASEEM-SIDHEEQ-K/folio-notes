import { useState } from "react";
import { colorFor, fmtDate } from "../utils";

function IconBtn({ onClick, title, children, danger }) {
  return (
    <button
      title={title}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`p-1 rounded-lg text-sm transition-colors hover:scale-110 active:scale-95 ${
        danger ? "hover:bg-red-100" : "hover:bg-black/10"
      }`}
    >
      {children}
    </button>
  );
}

export default function NoteCard({
  note,
  onEdit,
  onDelete,
  onTogglePin,
  onToggleArchive,
  onToggleSelect,
  selected,
  bulkMode,
}) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [hover, setHover] = useState(false);
  const theme = colorFor(note.color);
  const isInk = note.color === "ink";

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setConfirmDelete(false); }}
      style={{
        background: theme.bg,
        borderColor: selected ? "#6366f1" : hover ? theme.border : `${theme.border}88`,
        boxShadow: hover ? `0 8px 24px ${theme.border}55` : `0 2px 8px ${theme.border}33`,
        transform: hover ? "translateY(-2px)" : "none",
        transition: "all 0.2s ease",
      }}
      className={`rounded-2xl border-2 overflow-hidden flex flex-col relative cursor-default select-none ${
        selected ? "ring-2 ring-indigo-400 ring-offset-1" : ""
      }`}
    >
      {/* Pin badge */}
      {note.pinned && (
        <div className="absolute top-2 right-2 text-xs opacity-60" title="Pinned">📌</div>
      )}

      {/* Bulk checkbox */}
      {bulkMode && (
        <div className="absolute top-2 left-2">
          <input
            type="checkbox"
            checked={selected}
            onChange={() => onToggleSelect(note.id)}
            className="w-4 h-4 accent-indigo-500 cursor-pointer"
          />
        </div>
      )}

      {/* Body */}
      <div className="px-4 pt-4 pb-2 flex-1" onClick={() => !bulkMode && onEdit(note)}>
        {note.title && (
          <h3
            className="font-bold text-base mb-1 line-clamp-2"
            style={{ fontFamily: "'Playfair Display', serif", color: isInk ? "#e2e8f0" : "#1a1a2e" }}
          >
            {note.title}
          </h3>
        )}
        <div
          className="text-sm leading-relaxed line-clamp-6 prose-sm max-w-none"
          style={{ fontFamily: "'Lora', serif", color: isInk ? "#94a3b8" : "#4b5563" }}
          dangerouslySetInnerHTML={{ __html: note.content }}
        />
      </div>

      {/* Tags */}
      {note.tags?.length > 0 && (
        <div className="px-4 pb-2 flex flex-wrap gap-1">
          {note.tags.map((t) => (
            <span
              key={t}
              style={{ fontFamily: "'DM Mono', monospace", color: isInk ? "#a78bfa" : "#6b7280" }}
              className="text-xs px-2 py-0.5 rounded-full bg-black/5 border border-black/10"
            >
              #{t}
            </span>
          ))}
        </div>
      )}

      {/* Footer */}
      <div
        className="px-4 pb-3 flex items-center justify-between"
        style={{ color: isInk ? "#475569" : "#9ca3af" }}
      >
        <span className="text-xs" style={{ fontFamily: "'DM Mono', monospace" }}>
          {fmtDate(note.updatedAt)}
        </span>

        {(hover || confirmDelete) && !bulkMode && (
          <div className="flex items-center gap-1">
            <IconBtn title={note.pinned ? "Unpin" : "Pin"} onClick={() => onTogglePin(note.id)}>
              {note.pinned ? "📌" : "📍"}
            </IconBtn>
            <IconBtn title={note.archived ? "Unarchive" : "Archive"} onClick={() => onToggleArchive(note.id)}>
              {note.archived ? "📤" : "📥"}
            </IconBtn>
            <IconBtn title="Edit" onClick={() => onEdit(note)}>✏️</IconBtn>
            {confirmDelete ? (
              <>
                <IconBtn title="Confirm delete" onClick={() => onDelete(note.id)} danger>✓</IconBtn>
                <IconBtn title="Cancel" onClick={() => setConfirmDelete(false)}>✕</IconBtn>
              </>
            ) : (
              <IconBtn title="Delete" onClick={() => setConfirmDelete(true)} danger>🗑</IconBtn>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
