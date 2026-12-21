import { useId } from 'react';

export default function Field({ label, name, error, hint, as: Tag = 'input', className = '', children, ...props }) {
  const uid = useId();
  const id = `${uid}-${name}`;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      <Tag id={id} name={name} aria-invalid={error ? 'true' : undefined} aria-describedby={describedBy} className="field-input" {...props}>
        {children}
      </Tag>
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-stone">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
