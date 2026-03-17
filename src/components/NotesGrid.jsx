import NoteCard from "./NoteCard";
import EmptyState from "./EmptyState";

export default function NotesGrid({
  notes,
  layout,
  view,
  search,
  onEdit,
  onDelete,
  onTogglePin,
  onToggleArchive,
  onToggleSelect,
  selected,
  bulkMode,
}) {
  const gridClass =
    layout === "grid"
      ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      : "flex flex-col gap-3";

  if (notes.length === 0) {
    return (
      <div className={gridClass}>
        <EmptyState isArchive={view === "archive"} query={search} />
      </div>
    );
  }

  const pinned   = notes.filter((n) => n.pinned);
  const unpinned = notes.filter((n) => !n.pinned);

  const cardProps = (note) => ({
    key: note.id,
    note,
    onEdit,
    onDelete,
    onTogglePin,
    onToggleArchive,
    onToggleSelect,
    selected: selected.has(note.id),
    bulkMode,
  });

  return (
    <>
      {/* Pinned section */}
      {pinned.length > 0 && view === "notes" && (
        <>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Pinned</p>
          <div className={`mb-4 ${gridClass}`}>
            {pinned.map((note) => <NoteCard {...cardProps(note)} />)}
          </div>
          {unpinned.length > 0 && (
            <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">Others</p>
          )}
        </>
      )}

      {/* Unpinned / archive notes */}
      <div className={gridClass}>
        {(view === "archive" ? notes : unpinned).map((note) => (
          <NoteCard {...cardProps(note)} />
        ))}
      </div>
    </>
  );
}
