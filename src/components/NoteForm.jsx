import { useState, useEffect, useRef } from "react";
import { MAX_TITLE, MAX_CONTENT } from "../constants";
import { colorFor, plainText } from "../utils";
import ColorPicker from "./ColorPicker";
import TagInput from "./TagInput";
import RichToolbar from "./RichToolbar";

export default function NoteForm({ initial, allNotes, onSave, onCancel }) {
  const [title,  setTitle]  = useState(initial?.title  ?? "");
  const [color,  setColor]  = useState(initial?.color  ?? "cream");
  const [tags,   setTags]   = useState(initial?.tags   ?? []);
  const [errors, setErrors] = useState({});
  const editorRef = useRef(null);
  const theme = colorFor(color);
  const isInk = color === "ink";

  useEffect(() => {
    if (editorRef.current && initial?.content) {
      editorRef.current.innerHTML = initial.content;
    }
  }, []);

  const validate = () => {
    const errs = {};
    const plain = editorRef.current?.innerText?.trim() ?? "";
    if (!plain)                    errs.content   = "Content cannot be empty.";
    if (title.length > MAX_TITLE)  errs.title     = `Max ${MAX_TITLE} characters.`;
    if (plain.length > MAX_CONTENT)errs.content   = `Max ${MAX_CONTENT} characters.`;

    const dup = allNotes.find(
      (n) =>
        n.id !== initial?.id &&
        n.title.trim().toLowerCase() === title.trim().toLowerCase() &&
        plainText(n.content ?? "") === plain
    );
    if (dup) errs.duplicate = "A note with the same title and content already exists.";
    return errs;
  };

  const handleSave = () => {
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    onSave({ title: title.trim(), content: editorRef.current?.innerHTML ?? "", color, tags });
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") handleSave();
  };

  return (
    <div
      style={{ background: theme.bg, borderColor: theme.border }}
      className="rounded-2xl border-2 shadow-xl overflow-hidden flex flex-col"
      onKeyDown={handleKeyDown}
    >
      {/* Title */}
      <div className="px-4 pt-4 pb-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title (optional)"
          maxLength={MAX_TITLE}
          className="w-full bg-transparent text-lg font-bold placeholder-black/30 focus:outline-none"
          style={{ fontFamily: "'Playfair Display', serif", color: isInk ? "#e2e8f0" : "#1a1a2e" }}
        />
        <div className="flex justify-between text-xs mt-0.5" style={{ color: isInk ? "#94a3b8" : "#9ca3af" }}>
          {errors.title && <span className="text-red-500">{errors.title}</span>}
          <span className="ml-auto">{title.length}/{MAX_TITLE}</span>
        </div>
      </div>

      {/* Rich Editor */}
      <RichToolbar editorRef={editorRef} />
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={() => setErrors((e) => ({ ...e, content: undefined }))}
        className="flex-1 px-4 py-3 min-h-[120px] focus:outline-none text-sm leading-relaxed"
        style={{
          fontFamily: "'Lora', serif",
          color: isInk ? "#cbd5e1" : "#374151",
          caretColor: isInk ? "#a78bfa" : "#374151",
        }}
        data-placeholder="Take a note…"
      />
      {errors.content   && <p className="px-4 text-xs text-red-500">{errors.content}</p>}
      {errors.duplicate && <p className="px-4 text-xs text-red-500">{errors.duplicate}</p>}

      {/* Footer */}
      <div className="px-4 pb-4 pt-2 space-y-2">
        <TagInput tags={tags} onChange={setTags} />
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <ColorPicker value={color} onChange={setColor} />
          <div className="flex gap-2">
            <button
              onClick={onCancel}
              className="px-3 py-1 text-sm rounded-lg border border-black/15 hover:bg-black/5 transition-colors"
              style={{ color: isInk ? "#94a3b8" : "#6b7280" }}
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1 text-sm rounded-lg font-semibold shadow-sm transition-all hover:shadow-md active:scale-95"
              style={{ background: theme.border, color: isInk ? "#fff" : "#1a1a2e" }}
            >
              Save <kbd className="text-xs opacity-60 ml-1">⌘↵</kbd>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
