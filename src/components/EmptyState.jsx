export default function EmptyState({ isArchive, query }) {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-24 text-center">
      <div className="text-6xl mb-4 opacity-40">
        {isArchive ? "📦" : query ? "🔍" : "📝"}
      </div>
      <h3
        className="text-xl font-bold text-gray-400 mb-1"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {isArchive ? "Archive is empty" : query ? "No notes found" : "Your canvas awaits"}
      </h3>
      <p className="text-sm text-gray-400">
        {isArchive
          ? "Archived notes appear here."
          : query
          ? "Try a different search or tag."
          : "Click the button above to create your first note."}
      </p>
    </div>
  );
}
