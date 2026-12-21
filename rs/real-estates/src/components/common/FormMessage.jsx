import { AlertCircle, CheckCircle2 } from 'lucide-react';

export default function FormMessage({ type = 'error', children }) {
  if (!children) return null;
  const isError = type === 'error';
  const Icon = isError ? AlertCircle : CheckCircle2;
  return (
    <div
      role={isError ? 'alert' : 'status'}
      className={`flex items-start gap-3 border px-4 py-3 text-sm ${
        isError ? 'border-red-300 bg-red-50 text-red-900' : 'border-gold bg-white text-ink'
      }`}
    >
      <Icon className={`mt-0.5 h-4 w-4 shrink-0 ${isError ? 'text-red-700' : 'text-gold-deep'}`} aria-hidden="true" />
      <div>{children}</div>
    </div>
  );
}
