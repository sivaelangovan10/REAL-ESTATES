import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary: 'bg-ink text-ivory hover:bg-gold-deep border border-ink hover:border-gold-deep',
  gold: 'bg-gold text-ink hover:bg-gold-light border border-gold hover:border-gold-light',
  outline: 'border border-ink text-ink hover:bg-ink hover:text-ivory',
  light: 'border border-white/70 text-white hover:bg-white hover:text-ink',
  ghost: 'border border-transparent text-ink hover:text-gold-deep',
  danger: 'border border-red-700 text-red-800 hover:bg-red-700 hover:text-white',
};

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-[0.95rem]',
  lg: 'px-8 py-4 text-base',
};

export default function Button({
  as: Tag = 'button',
  variant = 'primary',
  size = 'md',
  loading = false,
  className = '',
  children,
  disabled,
  ...props
}) {
  const isButton = Tag === 'button';
  return (
    <Tag
      className={`inline-flex items-center justify-center gap-2 font-medium tracking-wide transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-60 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...(isButton ? { type: props.type ?? 'button', disabled: disabled || loading } : {})}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </Tag>
  );
}
