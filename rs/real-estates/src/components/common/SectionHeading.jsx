import { Link } from 'react-router-dom';

/** Left-aligned editorial heading with an optional link on the right. */
export default function SectionHeading({ title, text, linkTo, linkLabel, light = false, as: Tag = 'h2' }) {
  return (
    <div className="mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        <Tag className={`text-4xl leading-[1.05] md:text-6xl ${light ? 'text-ivory' : ''}`}>{title}</Tag>
        {text && <p className={`mt-5 max-w-xl text-lg leading-relaxed ${light ? 'text-ivory/70' : 'text-stone'}`}>{text}</p>}
      </div>
      {linkTo && (
        <Link to={linkTo} className={`shrink-0 pb-1 text-base font-medium text-link ${light ? 'text-ivory hover:text-gold-light' : ''}`}>
          {linkLabel}
        </Link>
      )}
    </div>
  );
}
