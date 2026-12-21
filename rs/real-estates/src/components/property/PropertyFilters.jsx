import { useEffect, useState } from 'react';
import Button from '../common/Button';
import Field from '../common/Field';
import { BEDROOM_OPTIONS, LISTING_TYPES, PROPERTY_TYPES } from '../../content/site';

/**
 * Controlled by the URL on the Properties page. Text and price inputs are applied on
 * "Apply filters"; listing type, property type and bedrooms apply immediately.
 */
export default function PropertyFilters({ filters, onApply, onReset }) {
  const [draft, setDraft] = useState(filters);
  const [priceError, setPriceError] = useState('');

  useEffect(() => setDraft(filters), [filters]);

  const update = (name, value, apply = false) => {
    const next = { ...draft, [name]: value };
    setDraft(next);
    if (apply) onApply(next);
  };

  const submit = (event) => {
    event.preventDefault();
    const min = Number(draft.minPrice);
    const max = Number(draft.maxPrice);
    if (draft.minPrice && draft.maxPrice && min > max) {
      setPriceError('Minimum price cannot be higher than maximum price.');
      return;
    }
    setPriceError('');
    onApply(draft);
  };

  const chip = (active) =>
    `border px-4 py-2 text-sm transition-colors ${active ? 'border-ink bg-ink text-ivory' : 'border-line bg-white hover:border-ink'}`;

  return (
    <form onSubmit={submit} className="space-y-8" aria-label="Filter properties">
      <Field label="Search" name="search" type="search" value={draft.search} onChange={(e) => update('search', e.target.value)} placeholder="Name, area or keyword" />
      <Field label="Location" name="location" value={draft.location} onChange={(e) => update('location', e.target.value)} placeholder="City or neighbourhood" />

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Looking to</legend>
        <div className="flex flex-wrap gap-2">
          {LISTING_TYPES.map((option) => (
            <button key={option.value || 'all'} type="button" aria-pressed={draft.listingType === option.value} onClick={() => update('listingType', option.value, true)} className={chip(draft.listingType === option.value)}>
              {option.label}
            </button>
          ))}
        </div>
      </fieldset>

      <Field as="select" label="Property type" name="propertyType" value={draft.propertyType} onChange={(e) => update('propertyType', e.target.value, true)}>
        <option value="">All types</option>
        {PROPERTY_TYPES.map((type) => (
          <option key={type.value} value={type.value}>{type.label}</option>
        ))}
      </Field>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Bedrooms</legend>
        <div className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={!draft.bedrooms} onClick={() => update('bedrooms', '', true)} className={chip(!draft.bedrooms)}>Any</button>
          {BEDROOM_OPTIONS.map((count) => (
            <button key={count} type="button" aria-pressed={draft.bedrooms === count} onClick={() => update('bedrooms', count, true)} className={chip(draft.bedrooms === count)}>
              {count === '5' ? '5+' : count}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-2 text-sm font-medium">Price range</legend>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Minimum" name="minPrice" type="number" min="0" inputMode="numeric" value={draft.minPrice} onChange={(e) => update('minPrice', e.target.value)} />
          <Field label="Maximum" name="maxPrice" type="number" min="0" inputMode="numeric" value={draft.maxPrice} onChange={(e) => update('maxPrice', e.target.value)} error={priceError} />
        </div>
      </fieldset>

      <div className="flex gap-3">
        <Button type="submit" className="flex-1">Apply filters</Button>
        <Button type="button" variant="outline" onClick={onReset}>Clear</Button>
      </div>
    </form>
  );
}
