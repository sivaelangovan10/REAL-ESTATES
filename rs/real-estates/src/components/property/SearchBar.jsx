import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import Button from '../common/Button';
import { BEDROOM_OPTIONS, PROPERTY_TYPES } from '../../content/site';

/** Home page search. Sends visitors to /properties with the criteria as query params. */
export default function SearchBar() {
  const navigate = useNavigate();
  const [values, setValues] = useState({ location: '', propertyType: '', bedrooms: '', maxPrice: '' });

  const onChange = (event) => setValues((prev) => ({ ...prev, [event.target.name]: event.target.value }));

  const onSubmit = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    Object.entries(values).forEach(([key, value]) => value && params.set(key, value));
    navigate(`/properties?${params.toString()}`);
  };

  const label = 'mb-1 block text-sm text-stone';
  const control = 'w-full border-0 border-b border-line bg-transparent px-0 py-2 text-base text-ink focus:border-ink focus:outline-none';

  return (
    <form onSubmit={onSubmit} role="search" aria-label="Search properties" className="grid gap-x-8 gap-y-5 bg-ivory p-6 text-ink md:grid-cols-2 md:p-8 lg:grid-cols-[1.4fr_1fr_0.8fr_1fr_auto] lg:items-end">
      <div>
        <label htmlFor="hero-location" className={label}>Location</label>
        <input id="hero-location" name="location" value={values.location} onChange={onChange} placeholder="City or neighbourhood" className={control} />
      </div>
      <div>
        <label htmlFor="hero-type" className={label}>Property type</label>
        <select id="hero-type" name="propertyType" value={values.propertyType} onChange={onChange} className={control}>
          <option value="">Any type</option>
          {PROPERTY_TYPES.map((type) => (
            <option key={type.value} value={type.value}>{type.label}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="hero-beds" className={label}>Bedrooms</label>
        <select id="hero-beds" name="bedrooms" value={values.bedrooms} onChange={onChange} className={control}>
          <option value="">Any</option>
          {BEDROOM_OPTIONS.map((count) => (
            <option key={count} value={count}>{count === '5' ? '5+' : count}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="hero-price" className={label}>Maximum price</label>
        <input id="hero-price" name="maxPrice" type="number" min="0" inputMode="numeric" value={values.maxPrice} onChange={onChange} placeholder="No limit" className={control} />
      </div>
      <Button type="submit" size="lg" className="md:col-span-2 lg:col-span-1">
        <Search className="h-4 w-4" aria-hidden="true" /> Search
      </Button>
    </form>
  );
}
