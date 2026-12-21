import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import EnquiryForm from '../components/property/EnquiryForm';
import MapPlaceholder from '../components/common/MapPlaceholder';
import usePageTitle from '../hooks/usePageTitle';
import { BRAND } from '../content/site';

export default function Contact() {
  usePageTitle('Contact');
  const row = 'flex gap-4';
  const icon = 'mt-1 h-5 w-5 shrink-0 text-gold-deep';

  return (
    <div className="container-x pb-24 pt-12 md:pt-16">
      <h1 className="text-5xl leading-none md:text-7xl">Contact</h1>
      <p className="mt-5 max-w-xl text-lg text-stone">Questions about a home, a development or selling with us? Write to us and an advisor will reply within one working day.</p>

      <div className="mt-14 grid gap-16 lg:grid-cols-2">
        <div className="space-y-10">
          <address className="space-y-6 not-italic">
            <p className={row}><Phone className={icon} aria-hidden="true" /><span><span className="block text-sm text-stone">Phone</span><a className="text-xl text-link" href={`tel:${BRAND.phone.replace(/\s/g, '')}`}>{BRAND.phone}</a></span></p>
            <p className={row}><Mail className={icon} aria-hidden="true" /><span><span className="block text-sm text-stone">Email</span><a className="text-xl text-link" href={`mailto:${BRAND.email}`}>{BRAND.email}</a></span></p>
            <p className={row}><MapPin className={icon} aria-hidden="true" /><span><span className="block text-sm text-stone">Office</span><span className="text-xl">{BRAND.address}</span></span></p>
            <p className={row}><Clock className={icon} aria-hidden="true" /><span><span className="block text-sm text-stone">Opening hours</span><span className="text-xl">{BRAND.hours}</span></span></p>
          </address>
          <MapPlaceholder label="Our office" className="min-h-[20rem]" />
        </div>

        <div className="border border-line bg-white p-6 md:p-10">
          <h2 className="mb-6 text-3xl">Send a message</h2>
          <EnquiryForm showSubject submitLabel="Send message" />
        </div>
      </div>
    </div>
  );
}
