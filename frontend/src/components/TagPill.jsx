export default function TagPill({ tag, onClick, active }) {
  return (
    <button
      onClick={() => onClick?.(tag)}
      className={[
        "px-2 py-1 rounded-full text-xs border transition-colors",
        active
          ? "bg-black text-white border-black"
          : "bg-white text-black border-gray-300 hover:bg-gray-100",
      ].join(" ")}
      title={`filter by ${tag}`}
    >
      #{tag}
    </button>
  );
}
