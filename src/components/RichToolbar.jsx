import { applyFmt } from "../utils";

function ToolBtn({ cmd, icon, title, editorRef }) {
  return (
    <button
      title={title}
      onMouseDown={(e) => {
        e.preventDefault();
        applyFmt(cmd);
        editorRef.current?.focus();
      }}
      className="px-2 py-1 text-xs rounded hover:bg-black/10 font-medium transition-colors"
    >
      {icon}
    </button>
  );
}

export default function RichToolbar({ editorRef }) {
  return (
    <div className="flex items-center gap-0.5 px-1 py-1 border-b border-black/10 flex-wrap">
      <ToolBtn cmd="bold"                editorRef={editorRef} icon={<b>B</b>}  title="Bold"           />
      <ToolBtn cmd="italic"              editorRef={editorRef} icon={<i>I</i>}  title="Italic"         />
      <ToolBtn cmd="underline"           editorRef={editorRef} icon={<u>U</u>}  title="Underline"      />
      <ToolBtn cmd="strikeThrough"       editorRef={editorRef} icon={<s>S</s>}  title="Strikethrough"  />
      <div className="w-px h-4 bg-black/20 mx-1" />
      <ToolBtn cmd="insertUnorderedList" editorRef={editorRef} icon="• List"    title="Bullet list"    />
      <ToolBtn cmd="insertOrderedList"   editorRef={editorRef} icon="1. List"   title="Numbered list"  />
      <div className="w-px h-4 bg-black/20 mx-1" />
      <ToolBtn cmd="removeFormat"        editorRef={editorRef} icon="T×"        title="Clear formatting"/>
    </div>
  );
}
