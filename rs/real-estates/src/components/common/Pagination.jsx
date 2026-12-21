import { ChevronLeft, ChevronRight } from 'lucide-react';

function buildPages(page, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, page, page - 1, page + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const result = [];
  sorted.forEach((p, i) => {
    if (i > 0 && p - sorted[i - 1] > 1) result.push('gap');
    result.push(p);
  });
  return result;
}

export default function Pagination({ page, totalPages, onChange }) {
  if (!totalPages || totalPages <= 1) return null;
  const pages = buildPages(page, totalPages);
  const base = 'grid h-11 min-w-[2.75rem] place-items-center border px-3 text-sm transition-colors';

  return (
    <nav aria-label="Pagination" className="mt-14 flex flex-wrap items-center justify-center gap-2">
      <button onClick={() => onChange(page - 1)} disabled={page <= 1} aria-label="Previous page" className={`${base} border-line hover:border-ink disabled:opacity-40`}>
        <ChevronLeft className="h-4 w-4" />
      </button>
      {pages.map((p, index) =>
        p === 'gap' ? (
          <span key={`gap-${index}`} className="px-1 text-stone" aria-hidden="true">
            ...
          </span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            aria-current={p === page ? 'page' : undefined}
            aria-label={`Page ${p}`}
            className={`${base} ${p === page ? 'border-ink bg-ink text-ivory' : 'border-line hover:border-ink'}`}
          >
            {p}
          </button>
        ),
      )}
      <button onClick={() => onChange(page + 1)} disabled={page >= totalPages} aria-label="Next page" className={`${base} border-line hover:border-ink disabled:opacity-40`}>
        <ChevronRight className="h-4 w-4" />
      </button>
    </nav>
  );
}
