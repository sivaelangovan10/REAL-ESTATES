import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import PropertyFilters from '../components/property/PropertyFilters';
import PropertyGrid from '../components/property/PropertyGrid';
import Pagination from '../components/common/Pagination';
import Button from '../components/common/Button';
import useFetch from '../hooks/useFetch';
import usePageTitle from '../hooks/usePageTitle';
import { getProperties } from '../api/propertyApi';
import { SORT_OPTIONS } from '../content/site';

const FILTER_KEYS = ['search', 'location', 'listingType', 'propertyType', 'minPrice', 'maxPrice', 'bedrooms'];
const PAGE_SIZE = 9;

export default function Properties() {
  usePageTitle('Properties');
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const filters = useMemo(() => Object.fromEntries(FILTER_KEYS.map((key) => [key, params.get(key) ?? ''])), [params]);
  const sort = params.get('sort') || 'newest';
  const page = Math.max(1, Number(params.get('page')) || 1);
  const activeCount = FILTER_KEYS.filter((key) => filters[key]).length;

  const { data, meta, loading, error, refetch } = useFetch(
    (signal) => getProperties({ ...filters, sort, page, limit: PAGE_SIZE }, signal),
    [params.toString()],
  );

  const update = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => (value ? next.set(key, value) : next.delete(key)));
    if (!('page' in patch)) next.delete('page');
    setParams(next);
  };

  const applyFilters = (values) => {
    update(Object.fromEntries(FILTER_KEYS.map((key) => [key, values[key] ?? ''])));
    setShowFilters(false);
  };

  const changePage = (nextPage) => {
    update({ page: nextPage > 1 ? String(nextPage) : '' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="container-x pb-24 pt-12 md:pt-16">
      <header className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-5xl leading-none md:text-7xl">Properties</h1>
          <p className="mt-4 text-lg text-stone" aria-live="polite">
            {loading ? 'Searching...' : error ? '' : `${meta?.total ?? data?.length ?? 0} homes match your search`}
          </p>
        </div>
        <div className="flex items-end gap-3">
          <div>
            <label htmlFor="sort" className="mb-1.5 block text-sm font-medium">Sort by</label>
            <select id="sort" value={sort} onChange={(e) => update({ sort: e.target.value === 'newest' ? '' : e.target.value })} className="field-input min-w-[13rem]">
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
          <Button variant="outline" className="h-[3.1rem] lg:hidden" onClick={() => setShowFilters((v) => !v)} aria-expanded={showFilters} aria-controls="filters-panel">
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> Filters{activeCount > 0 && ` (${activeCount})`}
          </Button>
        </div>
      </header>

      <div className="grid gap-12 lg:grid-cols-[18rem_1fr]">
        <aside id="filters-panel" className={`${showFilters ? 'block' : 'hidden'} lg:block`}>
          <div className="lg:sticky lg:top-28">
            <PropertyFilters filters={filters} onApply={applyFilters} onReset={() => setParams({})} />
          </div>
        </aside>

        <section aria-label="Search results">
          <PropertyGrid
            properties={data}
            loading={loading}
            error={error}
            onRetry={refetch}
            columns="sm:grid-cols-2 xl:grid-cols-3"
            emptyTitle="No properties match these filters"
            emptyText="Try widening the price range, choosing a different area or removing a filter."
            emptyAction={activeCount > 0 ? <Button variant="outline" onClick={() => setParams({})}>Clear all filters</Button> : null}
          />
          {!loading && !error && <Pagination page={page} totalPages={meta?.totalPages ?? 1} onChange={changePage} />}
        </section>
      </div>
    </div>
  );
}
