import SmartImage from '../common/SmartImage';
import { AUTH_IMAGE } from '../../content/site';

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="grid min-h-[calc(100svh-5rem)] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <SmartImage src={AUTH_IMAGE} alt="" loading="eager" className="absolute inset-0 h-full w-full object-cover opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" aria-hidden="true" />
        <p className="absolute bottom-12 left-12 max-w-sm font-display text-4xl leading-tight text-white">Save the homes you love and follow every viewing in one place.</p>
      </div>
      <div className="flex items-center px-5 py-14 md:px-12">
        <div className="mx-auto w-full max-w-md">
          <h1 className="text-5xl leading-none">{title}</h1>
          {subtitle && <p className="mt-4 text-stone">{subtitle}</p>}
          <div className="mt-10">{children}</div>
          {footer && <div className="mt-8 border-t border-line pt-6 text-stone">{footer}</div>}
        </div>
      </div>
    </div>
  );
}
