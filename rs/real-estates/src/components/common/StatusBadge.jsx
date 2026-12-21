import { titleCase } from '../../utils/format';

const TONES = {
  new: 'border-gold bg-gold/15 text-gold-deep',
  pending: 'border-gold bg-gold/15 text-gold-deep',
  upcoming: 'border-gold bg-gold/15 text-gold-deep',
  contacted: 'border-stone/40 bg-sand text-ink',
  confirmed: 'border-emerald-700/40 bg-emerald-50 text-emerald-900',
  available: 'border-emerald-700/40 bg-emerald-50 text-emerald-900',
  ongoing: 'border-emerald-700/40 bg-emerald-50 text-emerald-900',
  completed: 'border-stone/40 bg-sand text-ink',
  closed: 'border-stone/40 bg-sand text-ink',
  sold: 'border-stone/40 bg-sand text-ink',
  rented: 'border-stone/40 bg-sand text-ink',
  cancelled: 'border-red-300 bg-red-50 text-red-900',
  draft: 'border-stone/40 bg-white text-stone',
  admin: 'border-ink bg-ink text-ivory',
  user: 'border-line bg-white text-ink',
};

export default function StatusBadge({ value }) {
  if (!value) return null;
  return (
    <span className={`inline-block border px-2.5 py-0.5 text-xs font-medium ${TONES[value] ?? 'border-line bg-white'}`}>
      {titleCase(value)}
    </span>
  );
}
