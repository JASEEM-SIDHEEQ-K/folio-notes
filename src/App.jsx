import { useState, useEffect, useRef } from "react";
import { useNotes } from "./hooks/useNotes";
import { useToast } from "./hooks/useToast";
import { plainText } from "./utils";
import Header     from "./components/Header";
import Sidebar    from "./components/Sidebar";
import NoteForm   from "./components/NoteForm";
import NotesGrid  from "./components/NotesGrid";
import Toast      from "./components/Toast";

export default function App() {
  const { notes, createNote, updateNote, deleteNote, deleteMany, togglePin, toggleArchive, archiveMany } = useNotes();
  const { toast, showToast, clearToast } = useToast();

  const [view,        setView]        = useState("notes");
  const [layout,      setLayout]      = useState("grid");
  const [search,      setSearch]      = useState("");
  const [filterTag,   setFilterTag]   = useState("");
  const [filterColor, setFilterColor] = useState("");
  const [sortBy,      setSortBy]      = useState("updated");
  const [editNote,    setEditNote]    = useState(null); // null | "new" | noteObject
  const [selected,    setSelected]    = useState(new Set());
  const [bulkMode,    setBulkMode]    = useState(false);

  const searchRef = useRef(null);

  // ── Keyboard shortcuts ──
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") {
        setEditNote(null);
        setBulkMode(false);
        setSelected(new Set());
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "n" && !editNote) {
        e.preventDefault();
        setEditNote("new");
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [editNote]);

  // ── CRUD wrappers (add toast) ──
  const handleCreate = (data) => {
    createNote(data);
    setEditNote(null);
    showToast("Note created!");
  };

  const handleUpdate = (id, data) => {
    updateNote(id, data);
    setEditNote(null);
    showToast("Note updated!");
  };

  const handleDelete = (id) => {
    deleteNote(id);
    showToast("Note deleted.");
  };

  const handleArchive = (id) => {
    toggleArchive(id);
    showToast("Note archived.");
  };

  // ── Bulk ops ──
  const toggleSelect = (id) =>
    setSelected((prev) => {
      const s = new Set(prev);
      s.has(id) ? s.delete(id) : s.add(id);
      return s;
    });

  const bulkDelete = () => {
    deleteMany(selected);
    showToast(`${selected.size} note(s) deleted.`);
    setSelected(new Set());
    setBulkMode(false);
  };

  const bulkArchiveSelected = () => {
    archiveMany(selected);
    showToast(`${selected.size} note(s) archived.`);
    setSelected(new Set());
    setBulkMode(false);
  };

  // ── Derived data ──
  const allTags = [...new Set(notes.flatMap((n) => n.tags ?? []))].sort();

  const visible = notes
    .filter((n) => (view === "archive") === !!n.archived)
    .filter((n) => {
      if (!search) return true;
      const q = search.toLowerCase();
      return (
        n.title.toLowerCase().includes(q) ||
        plainText(n.content ?? "").toLowerCase().includes(q) ||
        (n.tags ?? []).some((t) => t.includes(q))
      );
    })
    .filter((n) => !filterTag   || (n.tags ?? []).includes(filterTag))
    .filter((n) => !filterColor || n.color === filterColor)
    .sort((a, b) => {
      if (a.pinned !== b.pinned)   return b.pinned - a.pinned;
      if (sortBy === "title")      return a.title.localeCompare(b.title);
      if (sortBy === "created")    return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === "color")      return a.color.localeCompare(b.color);
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });

  const activeCount   = notes.filter((n) => !n.archived).length;
  const archivedCount = notes.filter((n) =>  n.archived).length;

  // ── Section label ──
  const sectionLabel = view === "archive"
    ? "Archive"
    : filterTag   ? `#${filterTag}`
    : filterColor ? filterColor.charAt(0).toUpperCase() + filterColor.slice(1)
    : "All Notes";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Lora:ital,wght@0,400;0,500;1,400&family=DM+Mono:wght@400;500&display=swap');
        [contenteditable]:empty:before { content: attr(data-placeholder); color: #aaa; pointer-events: none; }
        @keyframes fadeUp { from { opacity:0; transform:translate(-50%,12px); } to { opacity:1; transform:translate(-50%,0); } }
        .line-clamp-2 { display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical; overflow:hidden; }
        .line-clamp-6 { display:-webkit-box; -webkit-line-clamp:6; -webkit-box-orient:vertical; overflow:hidden; }
        .prose-sm ul { list-style:disc; padding-left:1.2em; }
        .prose-sm ol { list-style:decimal; padding-left:1.2em; }
        * { box-sizing: border-box; }
      `}</style>

      <div
        className="min-h-screen"
        style={{
          background: "linear-gradient(135deg, #faf7f2 0%, #f5f0e8 50%, #ede8df 100%)",
          fontFamily: "'Lora', serif",
        }}
      >
        {/* ── Navbar ── */}
        <Header
          search={search}
          setSearch={setSearch}
          sortBy={sortBy}
          setSortBy={setSortBy}
          layout={layout}
          setLayout={setLayout}
          onNewNote={() => setEditNote("new")}
          view={view}
          searchRef={searchRef}
        />

        <div className="max-w-6xl mx-auto px-4 py-6 flex gap-6">
          {/* ── Sidebar ── */}
          <Sidebar
            view={view}
            setView={setView}
            filterTag={filterTag}
            setFilterTag={setFilterTag}
            filterColor={filterColor}
            setFilterColor={setFilterColor}
            allTags={allTags}
            archivedCount={archivedCount}
            activeCount={activeCount}
            bulkMode={bulkMode}
            setBulkMode={setBulkMode}
            setSelected={setSelected}
          />

          {/* ── Main ── */}
          <main className="flex-1 min-w-0">
            {/* Bulk action bar */}
            {bulkMode && selected.size > 0 && (
              <div className="mb-4 flex items-center gap-3 px-4 py-3 rounded-xl bg-indigo-50 border border-indigo-200">
                <span className="text-sm font-medium text-indigo-700">{selected.size} selected</span>
                <button onClick={bulkArchiveSelected} className="text-xs px-3 py-1.5 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-700 transition-colors">Archive</button>
                <button onClick={bulkDelete}           className="text-xs px-3 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-600 transition-colors">Delete</button>
              </div>
            )}

            {/* Section header */}
            <div className="flex items-center justify-between mb-4">
              <h2
                className="font-bold text-lg"
                style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e" }}
              >
                {sectionLabel}
                <span className="text-sm font-normal text-gray-400 ml-2">({visible.length})</span>
              </h2>
              {(filterTag || filterColor || search) && (
                <button
                  onClick={() => { setSearch(""); setFilterTag(""); setFilterColor(""); }}
                  className="text-xs text-indigo-500 hover:text-indigo-700 underline"
                >
                  Clear filters
                </button>
              )}
            </div>

            {/* Create form */}
            {editNote === "new" && (
              <div className="mb-6">
                <NoteForm
                  allNotes={notes}
                  onSave={handleCreate}
                  onCancel={() => setEditNote(null)}
                />
              </div>
            )}

            {/* Edit modal */}
            {editNote && editNote !== "new" && (
              <div
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
                style={{ background: "rgba(0,0,0,0.4)", backdropFilter: "blur(4px)" }}
              >
                <div className="w-full max-w-lg">
                  <NoteForm
                    initial={editNote}
                    allNotes={notes}
                    onSave={(data) => handleUpdate(editNote.id, data)}
                    onCancel={() => setEditNote(null)}
                  />
                </div>
              </div>
            )}

            {/* Notes */}
            <NotesGrid
              notes={visible}
              layout={layout}
              view={view}
              search={search}
              onEdit={setEditNote}
              onDelete={handleDelete}
              onTogglePin={togglePin}
              onToggleArchive={handleArchive}
              onToggleSelect={toggleSelect}
              selected={selected}
              bulkMode={bulkMode}
            />
          </main>
        </div>
      </div>

      {toast && <Toast message={toast.message} type={toast.type} onDone={clearToast} />}
    </>
  );
}
