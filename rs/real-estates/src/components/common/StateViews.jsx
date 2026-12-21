import { AlertCircle, Inbox } from 'lucide-react';
import Button from './Button';

export function ErrorState({ message, onRetry, className = '' }) {
  return (
    <div role="alert" className={`border border-line bg-white px-6 py-14 text-center ${className}`}>
      <AlertCircle className="mx-auto h-8 w-8 text-red-700" aria-hidden="true" />
      <h3 className="mt-4 text-2xl">We could not load this</h3>
      <p className="mx-auto mt-2 max-w-md text-stone">{message || 'Something went wrong while contacting the server.'}</p>
      {onRetry && (
        <Button onClick={onRetry} variant="outline" className="mt-6">
          Try again
        </Button>
      )}
    </div>
  );
}

export function EmptyState({ title, text, action, className = '' }) {
  return (
    <div className={`border border-dashed border-line px-6 py-14 text-center ${className}`}>
      <Inbox className="mx-auto h-8 w-8 text-gold-deep" aria-hidden="true" />
      <h3 className="mt-4 text-2xl">{title}</h3>
      {text && <p className="mx-auto mt-2 max-w-md text-stone">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function PageLoader() {
  return (
    <div role="status" className="grid min-h-[50vh] place-items-center">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-line border-t-gold" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
