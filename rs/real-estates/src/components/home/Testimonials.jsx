import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../../content/site';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];
  const go = (delta) => setIndex((value) => (value + delta + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section aria-labelledby="testimonials-title" className="section-y">
      <div className="container-x">
        <h2 id="testimonials-title" className="sr-only">Client testimonials</h2>
        <figure className="mx-auto max-w-4xl" aria-live="polite">
          <blockquote className="font-display text-3xl leading-snug md:text-5xl md:leading-[1.2]">
            &ldquo;{current.quote}&rdquo;
          </blockquote>
          <figcaption className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="text-lg font-medium">{current.name}</p>
              <p className="text-stone">{current.detail}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center border border-line hover:border-ink"><ChevronLeft className="h-5 w-5" /></button>
              <button onClick={() => go(1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center border border-line hover:border-ink"><ChevronRight className="h-5 w-5" /></button>
            </div>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
