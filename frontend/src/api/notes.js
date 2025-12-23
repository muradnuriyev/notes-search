const BASE =
  (typeof import.meta !== "undefined" && import.meta.env?.VITE_API_BASE) ||
  "http://localhost:5000";

const NOTES_URL = `${BASE.replace(/\/$/, "")}/api/notes`;

export async function fetchNotes(params) {
  const qs = new URLSearchParams(params);
  const r = await fetch(`${NOTES_URL}?${qs.toString()}`);
  if (!r.ok) throw new Error("Failed to fetch notes");
  return r.json();
}

export async function createNote(payload) {
  const r = await fetch(NOTES_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function updateNote(id, payload) {
  const r = await fetch(`${NOTES_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!r.ok) throw new Error(await r.text());
  return r.json();
}

export async function deleteNote(id) {
  const r = await fetch(`${NOTES_URL}/${id}`, { method: "DELETE" });
  if (!r.ok) throw new Error("Failed to delete note");
}
