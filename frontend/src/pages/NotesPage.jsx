import { useEffect, useMemo, useState } from "react";
import { createNote, deleteNote, fetchNotes, updateNote } from "../api/notes";
import NoteCard from "../components/NoteCard";
import NoteEditorModal from "../components/NoteEditorModal";
import Pagination from "../components/Pagination";

export default function NotesPage() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");
  const [sort, setSort] = useState("created_desc");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(8);

  const [data, setData] = useState({ items: [], page: 1, totalPages: 1, totalItems: 0 });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const params = useMemo(
    () => ({ q, tag, sort, page, pageSize }),
    [q, tag, sort, page, pageSize]
  );

  async function load() {
    setLoading(true);
    setErr("");
    try {
      const res = await fetchNotes(params);
      setData(res);
    } catch (e) {
      setErr(e.message || "error");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, tag, sort, page, pageSize]);

  async function onCreate() {
    setEditing(null);
    setModalOpen(true);
  }

  async function onSave(payload) {
    try {
      if (editing) {
        await updateNote(editing.id, payload);
      } else {
        await createNote(payload);
      }
      setModalOpen(false);
      setEditing(null);
      setPage(1);
      await load();
    } catch (e) {
      alert(e.message || "save error");
    }
  }

  async function onDelete(note) {
    if (!confirm(`delete "${note.title}"?`)) return;
    try {
      await deleteNote(note.id);
      await load();
    } catch (e) {
      alert(e.message || "delete error");
    }
  }

  function onEdit(note) {
    setEditing(note);
    setModalOpen(true);
  }

  function onTagClick(t) {
    setTag((cur) => (cur === t ? "" : t));
    setPage(1);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto p-4">
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold">notes</h1>
            <p className="text-sm text-gray-600">
              search + tags + sort + paging (react + tailwind + asp.net)
            </p>
          </div>
          <button
            onClick={onCreate}
            className="px-4 py-2 rounded-2xl bg-black text-white shadow-sm"
          >
            + new note
          </button>
        </header>

        <section className="mt-4 bg-white border border-gray-200 rounded-2xl p-4">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
            <div className="md:col-span-2">
              <label className="text-xs text-gray-600">search</label>
              <input
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-black/20"
                placeholder="type to search title/content…"
              />
            </div>

            <div>
              <label className="text-xs text-gray-600">sort</label>
              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value);
                  setPage(1);
                }}
                className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-200 bg-white"
              >
                <option value="created_desc">newest</option>
                <option value="created_asc">oldest</option>
                <option value="title_asc">title a-z</option>
                <option value="title_desc">title z-a</option>
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-600">page size</label>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className="mt-1 w-full px-3 py-2 rounded-xl border border-gray-200 bg-white"
              >
                <option value="6">6</option>
                <option value="8">8</option>
                <option value="10">10</option>
                <option value="12">12</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => {
                  setQ("");
                  setTag("");
                  setSort("created_desc");
                  setPage(1);
                }}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 hover:bg-gray-50"
              >
                reset
              </button>
            </div>
          </div>

          {tag && (
            <div className="mt-3 text-sm">
              active tag: <span className="font-semibold">#{tag}</span>{" "}
              <button className="underline" onClick={() => setTag("")}>
                clear
              </button>
            </div>
          )}
        </section>

        <section className="mt-4">
          {loading && <div className="text-sm text-gray-600">loading…</div>}
          {err && <div className="text-sm text-red-600">{err}</div>}

          {!loading && !err && data.items.length === 0 && (
            <div className="text-sm text-gray-600">no notes yet</div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.items.map((n) => (
              <NoteCard
                key={n.id}
                note={n}
                onEdit={onEdit}
                onDelete={onDelete}
                onTagClick={onTagClick}
                activeTag={tag}
              />
            ))}
          </div>

          <Pagination
            page={data.page}
            totalPages={data.totalPages}
            onPage={(p) => setPage(p)}
          />
          <div className="text-xs text-gray-500 mt-2">
            total: {data.totalItems}
          </div>
        </section>
      </div>

      <NoteEditorModal
        open={modalOpen}
        initial={editing}
        onClose={() => {
          setModalOpen(false);
          setEditing(null);
        }}
        onSave={onSave}
      />
    </div>
  );
}
