import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import Modal from '../common/Modal';
import SmartImage from '../common/SmartImage';

function Lightbox({ images, index, onIndex, onClose }) {
  const go = useCallback((delta) => onIndex((index + delta + images.length) % images.length), [index, images.length, onIndex]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight') go(1);
      if (event.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [go]);

  const current = images[index];
  return (
    <div className="relative flex h-full min-h-[100svh] flex-col bg-ink text-ivory">
      <div className="flex items-center justify-between px-5 py-4">
        <p aria-live="polite">{index + 1} / {images.length}</p>
        <button onClick={onClose} aria-label="Close gallery" className="p-2 hover:text-gold"><X className="h-6 w-6" /></button>
      </div>
      <div className="relative flex flex-1 items-center justify-center px-4 pb-8">
        <SmartImage src={current.url} alt={current.alt || ''} loading="eager" className="max-h-[78svh] w-auto max-w-full object-contain" />
        {images.length > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous photo" className="absolute left-3 grid h-12 w-12 place-items-center bg-black/50 hover:bg-gold hover:text-ink"><ChevronLeft /></button>
            <button onClick={() => go(1)} aria-label="Next photo" className="absolute right-3 grid h-12 w-12 place-items-center bg-black/50 hover:bg-gold hover:text-ink"><ChevronRight /></button>
          </>
        )}
      </div>
    </div>
  );
}

export default function Gallery({ images = [], title }) {
  const [openIndex, setOpenIndex] = useState(null);
  const list = images.filter((image) => image?.url);

  if (list.length === 0) {
    return <SmartImage src="" alt={title} className="aspect-[16/7] w-full" />;
  }

  const shown = list.slice(0, 5);
  const hasMany = list.length > 1;

  return (
    <>
      <div className={`grid gap-2 ${hasMany ? 'md:h-[34rem] md:grid-cols-4 md:grid-rows-2' : ''}`}>
        {shown.map((image, index) => (
          <button
            key={image.url + index}
            onClick={() => setOpenIndex(index)}
            aria-label={`Open photo ${index + 1} of ${list.length}`}
            className={`relative overflow-hidden bg-sand ${index === 0 ? (hasMany ? 'aspect-[4/3] md:col-span-2 md:row-span-2 md:aspect-auto' : 'aspect-[16/8]') : 'hidden md:block'}`}
          >
            <SmartImage src={image.url} alt={image.alt || `${title}, photo ${index + 1}`} loading={index === 0 ? 'eager' : 'lazy'} className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
          </button>
        ))}
        {list.length > 1 && (
          <button
            onClick={() => setOpenIndex(0)}
            className="flex items-center gap-2 border border-ink px-4 py-3 text-sm font-medium md:hidden"
          >
            <Images className="h-4 w-4" aria-hidden="true" /> View all {list.length} photos
          </button>
        )}
      </div>
      {list.length > 5 && (
        <button onClick={() => setOpenIndex(0)} className="mt-3 hidden items-center gap-2 text-sm font-medium text-link md:inline-flex">
          <Images className="h-4 w-4" aria-hidden="true" /> View all {list.length} photos
        </button>
      )}

      <Modal open={openIndex !== null} onClose={() => setOpenIndex(null)} title={`${title} photo gallery`} size="full" dark hideHeader>
        {openIndex !== null && <Lightbox images={list} index={openIndex} onIndex={setOpenIndex} onClose={() => setOpenIndex(null)} />}
      </Modal>
    </>
  );
}
