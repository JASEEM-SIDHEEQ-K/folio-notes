import { useState } from "react";
import { MAX_TAG, MAX_TAGS } from "../constants";

export default function TagInput({ tags, onChange }) {
  const [input, setInput] = useState("");
  const [err, setErr] = useState("");

  const add = () => {
    const t = input.trim().toLowerCase().replace(/\s+/g, "-");
    if (!t) return;
    if (t.length > MAX_TAG)     { setErr(`Max ${MAX_TAG} chars`);    return; }
    if (tags.length >= MAX_TAGS) { setErr(`Max ${MAX_TAGS} tags`);    return; }
    if (tags.includes(t))        { setErr("Duplicate tag");           return; }
    onChange([...tags, t]);
    setInput("");
    setErr("");
  };

  return (
    <div>
      <div className="flex flex-wrap gap-1 mb-1">
        {tags.map((t) => (
          <span
            key={t}
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-gray-100 text-gray-600 border border-gray-200"
          >
            #{t}
            <button
              onClick={() => onChange(tags.filter((x) => x !== t))}
              className="hover:text-red-400 leading-none"
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-1">
        <input
          value={input}
          onChange={(e) => { setInput(e.target.value); setErr(""); }}
          onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), add())}
          placeholder="Add tag…"
          maxLength={MAX_TAG}
          className="flex-1 px-2 py-1 text-xs rounded border border-gray-200 bg-white/60 focus:outline-none focus:border-gray-400"
        />
        <button
          onClick={add}
          className="px-2 py-1 text-xs rounded border border-gray-200 bg-white/60 hover:bg-gray-100"
        >
          +
        </button>
      </div>
      {err && <p className="text-xs text-red-500 mt-0.5">{err}</p>}
    </div>
  );
}
