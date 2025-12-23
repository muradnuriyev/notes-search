import TagPill from "./TagPill";

export default function NoteCard({ note, onEdit, onDelete, onTagClick, activeTag }) {
  return (
    <div className="border border-gray-200 rounded-2xl p-4 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold">{note.title}</h3>
          <p className="text-xs text-gray-500 mt-1">
            {new Date(note.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onEdit(note)}
            className="px-3 py-1 rounded-xl border border-gray-200 hover:bg-gray-50 text-sm"
          >
            edit
          </button>
          <button
            onClick={() => onDelete(note)}
            className="px-3 py-1 rounded-xl border border-gray-200 hover:bg-gray-50 text-sm"
          >
            delete
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-800 mt-3 whitespace-pre-wrap">
        {note.content?.length > 240 ? note.content.slice(0, 240) + "…" : note.content}
      </p>

      <div className="flex flex-wrap gap-2 mt-3">
        {note.tags?.length ? (
          note.tags.map((t) => (
            <TagPill key={t} tag={t} onClick={onTagClick} active={activeTag === t} />
          ))
        ) : (
          <span className="text-xs text-gray-400">no tags</span>
        )}
      </div>
    </div>
  );
}
