import { COLOR_THEMES } from "../constants";
import { colorFor } from "../utils";

export default function Sidebar({
  view,
  setView,
  filterTag,
  setFilterTag,
  filterColor,
  setFilterColor,
  allTags,
  archivedCount,
  activeCount,
  bulkMode,
  setBulkMode,
  setSelected,
}) {
  const navItems = [
    { id: "notes",   icon: "📝", label: "Notes",   count: activeCount   },
    { id: "archive", icon: "📦", label: "Archive", count: archivedCount },
  ];

  return (
    <aside className="hidden md:flex flex-col gap-2 w-48 shrink-0">
      {/* Views */}
      <div className="mb-2">
        {navItems.map((v) => (
          <button
            key={v.id}
            onClick={() => { setView(v.id); setFilterTag(""); setFilterColor(""); }}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm mb-1 transition-colors ${
              view === v.id ? "bg-gray-900 text-white font-semibold" : "hover:bg-black/5 text-gray-600"
            }`}
          >
            <span>{v.icon}</span>
            {v.label}
            <span className="ml-auto text-xs opacity-60">{v.count}</span>
          </button>
        ))}
      </div>

      {/* Color filter */}
      <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 px-1 mb-1">Color</p>
      <div className="flex flex-wrap gap-1.5 mb-3">
        <button
          onClick={() => setFilterColor("")}
          className={`text-xs px-2 py-0.5 rounded-full border transition-colors ${
            !filterColor ? "bg-gray-900 text-white border-gray-900" : "border-gray-300 hover:bg-gray-100"
          }`}
        >
          All
        </button>
        {COLOR_THEMES.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilterColor(filterColor === c.id ? "" : c.id)}
            style={{
              background: c.bg,
              borderColor: filterColor === c.id ? "#374151" : c.border,
            }}
            className={`text-xs px-2 py-0.5 rounded-full border-2 transition-all ${
              filterColor === c.id ? "font-semibold scale-105" : ""
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Tag filter */}
      {allTags.length > 0 && (
        <>
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 px-1 mb-1">Tags</p>
          <div className="flex flex-col gap-0.5">
            {allTags.map((t) => (
              <button
                key={t}
                onClick={() => setFilterTag(filterTag === t ? "" : t)}
                style={{ fontFamily: "'DM Mono', monospace" }}
                className={`text-xs text-left px-3 py-1.5 rounded-xl transition-colors ${
                  filterTag === t ? "bg-gray-900 text-white" : "text-gray-600 hover:bg-black/5"
                }`}
              >
                #{t}
              </button>
            ))}
          </div>
        </>
      )}

      {/* Bulk mode toggle */}
      {view === "notes" && activeCount > 0 && (
        <button
          onClick={() => { setBulkMode(!bulkMode); setSelected(new Set()); }}
          className={`mt-4 text-xs px-3 py-2 rounded-xl border transition-colors ${
            bulkMode
              ? "bg-red-50 border-red-300 text-red-600"
              : "border-gray-200 text-gray-500 hover:bg-gray-50"
          }`}
        >
          {bulkMode ? "✕ Cancel Bulk" : "⊡ Bulk Select"}
        </button>
      )}
    </aside>
  );
}
