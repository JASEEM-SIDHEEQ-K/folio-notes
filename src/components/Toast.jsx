import { useEffect } from "react";

export default function Toast({ message, type, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: 28,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
        pointerEvents: "none",
        animation: "fadeUp 0.3s ease",
      }}
      className={`px-5 py-3 rounded-xl shadow-2xl text-sm font-medium flex items-center gap-2 ${
        type === "error" ? "bg-red-600 text-white" : "bg-gray-900 text-white"
      }`}
    >
      {type === "error" ? "⚠️" : "✓"} {message}
    </div>
  );
}
