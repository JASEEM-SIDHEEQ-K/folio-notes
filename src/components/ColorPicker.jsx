import { COLOR_THEMES } from "../constants";

export default function ColorPicker({ value, onChange }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {COLOR_THEMES.map((c) => (
        <button
          key={c.id}
          title={c.label}
          onClick={() => onChange(c.id)}
          style={{ background: c.bg, borderColor: c.border }}
          className={`w-6 h-6 rounded-full border-2 transition-transform hover:scale-110 ${
            value === c.id ? "ring-2 ring-offset-1 ring-gray-400 scale-110" : ""
          }`}
        />
      ))}
    </div>
  );
}
