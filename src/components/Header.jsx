import { SORT_OPTIONS } from "../constants";

export default function Header({
  search,
  setSearch,
  sortBy,
  setSortBy,
  layout,
  setLayout,
  onNewNote,
  view,
  searchRef,
}) {
  return (
    <header
      className="sticky top-0 z-40 backdrop-blur-md border-b border-black/10"
      style={{ background: "rgba(250,247,242,0.92)" }}
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3 flex-wrap">
        {/* Logo */}
        <div className="flex items-center gap-2 mr-2">
          <span className="text-2xl">📓</span>
          <span
            className="font-bold text-xl"
            style={{ fontFamily: "'Playfair Display', serif", color: "#1a1a2e" }}
          >
            Folio
          </span>
        </div>

        {/* Search */}
        <div className="flex-1 min-w-[180px] relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">🔍</span>
          <input
            ref={searchRef}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes… (⌘K)"
            className="w-full pl-8 pr-3 py-2 rounded-xl border border-black/15 bg-white/70 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200 focus:border-indigo-300"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          )}
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 rounded-xl border border-black/15 bg-white/70 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-200 cursor-pointer"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        {/* Layout toggle */}
        <div className="flex rounded-xl border border-black/15 overflow-hidden bg-white/70">
          {["grid", "list"].map((l) => (
            <button
              key={l}
              onClick={() => setLayout(l)}
              className={`px-3 py-2 text-sm transition-colors ${
                layout === l ? "bg-gray-900 text-white" : "hover:bg-gray-100"
              }`}
            >
              {l === "grid" ? "⊞" : "☰"}
            </button>
          ))}
        </div>

        {/* New note button */}
        {view === "notes" && (
          <button
            onClick={onNewNote}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white shadow-md hover:shadow-lg active:scale-95 transition-all"
            style={{ background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)" }}
          >
            + New <kbd className="text-xs opacity-60">⌘N</kbd>
          </button>
        )}
      </div>
    </header>
  );
}
