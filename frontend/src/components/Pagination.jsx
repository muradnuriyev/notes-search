export default function Pagination({ page, totalPages, onPage }) {
  const prevDisabled = page <= 1;
  const nextDisabled = page >= totalPages;

  return (
    <div className="flex items-center justify-between mt-4">
      <button
        disabled={prevDisabled}
        onClick={() => onPage(page - 1)}
        className="px-3 py-2 rounded-xl border border-gray-200 disabled:opacity-40"
      >
        prev
      </button>

      <div className="text-sm text-gray-600">
        page <span className="font-semibold">{page}</span> / {totalPages}
      </div>

      <button
        disabled={nextDisabled}
        onClick={() => onPage(page + 1)}
        className="px-3 py-2 rounded-xl border border-gray-200 disabled:opacity-40"
      >
        next
      </button>
    </div>
  );
}
