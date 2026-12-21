import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import SearchBar from '../property/SearchBar';
import Button from '../common/Button';
import { HERO_SLIDES } from '../../content/site';

export default function Hero() {
  const [index, setIndex] = useState(0);

  // Advance every 7 seconds; restarts whenever a slide is chosen manually.
  useEffect(() => {
    const timer = setTimeout(() => setIndex((value) => (value + 1) % HERO_SLIDES.length), 7000);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <section aria-label="Introduction" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink text-white">
      <div className="absolute inset-0" aria-hidden="true">
        {HERO_SLIDES.map((slide, i) => (
          <motion.img
            key={slide.id}
            src={slide.image}
            alt=""
            fetchpriority={i === 0 ? 'high' : 'low'}
            className="absolute inset-0 h-full w-full object-cover"
            initial={false}
            animate={{ opacity: i === index ? 1 : 0, scale: i === index ? 1 : 1.08 }}
            transition={{ opacity: { duration: 1.4 }, scale: { duration: 8, ease: 'linear' } }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/40" />
      </div>

      <div className="container-x relative pb-8 pt-40 md:pb-12">
        <div className="grid items-end gap-10 lg:grid-cols-[1fr_auto]">
          <div className="max-w-4xl">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl leading-[0.98] sm:text-6xl md:text-8xl"
            >
              Homes with a view worth coming back to
            </motion.h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-white/80 md:text-xl">
              Villas, penthouses and apartments in the city's most sought-after addresses, chosen and presented by advisors who know every street.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Button as={Link} to="/properties" variant="gold" size="lg">Explore properties</Button>
              <Button as={Link} to="/projects" variant="light" size="lg">View developments</Button>
            </div>
          </div>

          <div role="group" aria-label="Featured neighbourhoods" className="flex gap-2 lg:flex-col lg:items-end lg:gap-3">
            {HERO_SLIDES.map((slide, i) => (
              <button
                key={slide.id}
                onClick={() => setIndex(i)}
                aria-pressed={i === index}
                aria-label={`Show ${slide.place}, ${slide.note}`}
                className={`group flex items-center gap-4 text-left transition-opacity ${i === index ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
              >
                <span className="hidden text-right lg:block">
                  <span className="block font-display text-xl">{slide.place}</span>
                  <span className="block text-sm text-white/70">{slide.note}</span>
                </span>
                <span aria-hidden="true" className={`block h-0.5 transition-all duration-500 ${i === index ? 'w-12 bg-gold' : 'w-6 bg-white'}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-12 shadow-2xl">
          <SearchBar />
        </div>
      </div>
    </section>
  );
}
