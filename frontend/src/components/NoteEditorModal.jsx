import { useEffect, useState } from "react";

function parseTags(str) {
  return str
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean);
}

export default function NoteEditorModal({ open, initial, onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tagsText, setTagsText] = useState("");

  useEffect(() => {
    if (!open) return;
    setTitle(initial?.title || "");
    setContent(initial?.content || "");
    setTagsText((initial?.tags || []).join(", "));
  }, [open, initial]);

  if (!open) return null;

  const canSave = title.trim().length > 0;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-lg border border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">
            {initial ? "edit note" : "new note"}
          </h2>
          <button
            onClick={onClose}
            className="px-3 py-1 rounded-xl border border-gray-200 hover:bg-gray-50"
          >
            close
          </button>
        </div>

        <div className="mt-3 space-y-3">
          <div>
            <label className="text-sm text-gray-600">title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder="e.g. meeting notes"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="mt-1 w-full min-h-[140px] px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder="write something…"
            />
          </div>

          <div>
            <label className="text-sm text-gray-600">tags (comma separated)</label>
            <input
              value={tagsText}
              onChange={(e) => setTagsText(e.target.value)}
              className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black/20"
              placeholder="work, ideas, urgent"
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl border border-gray-200 hover:bg-gray-50"
          >
            cancel
          </button>
          <button
            disabled={!canSave}
            onClick={() =>
              onSave({
                title: title.trim(),
                content,
                tags: parseTags(tagsText),
              })
            }
            className="px-4 py-2 rounded-xl bg-black text-white disabled:opacity-40"
          >
            save
          </button>
        </div>
      </div>
    </div>
  );
}
