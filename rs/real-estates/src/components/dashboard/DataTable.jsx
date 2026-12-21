import Skeleton from '../common/Skeleton';
import { EmptyState, ErrorState } from '../common/StateViews';

export default function DataTable({ columns, rows, loading, error, onRetry, emptyTitle = 'Nothing here yet', emptyText, emptyAction, caption }) {
  if (error) return <ErrorState message={error} onRetry={onRetry} />;
  if (loading) {
    return (
      <div role="status" aria-label="Loading" className="space-y-3">
        {Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
      </div>
    );
  }
  if (!rows || rows.length === 0) return <EmptyState title={emptyTitle} text={emptyText} action={emptyAction} />;

  return (
    <div className="overflow-x-auto border border-line bg-white">
      <table className="w-full min-w-[40rem] border-collapse text-left text-[0.95rem]">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr className="border-b border-line bg-sand/50">
            {columns.map((col) => (
              <th key={col.header} scope="col" className={`px-4 py-3 text-sm font-medium text-stone ${col.className ?? ''}`}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map((row) => (
            <tr key={row._id} className="align-top">
              {columns.map((col) => (
                <td key={col.header} className={`px-4 py-4 ${col.className ?? ''}`}>{col.render(row)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
