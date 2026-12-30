import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeritageJourney.css';

gsap.registerPlugin(ScrollTrigger);

interface Chapter {
  year: string;
  location: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
}

const BASE = import.meta.env.BASE_URL;

const CHAPTERS: Chapter[] = [
  {
    year: '1980',
    location: 'Seoul, South Korea',
    title: 'Foundation in South Korea',
    desc: 'Established by water scientist Dr. KYK with a singular vision: engineer medical-grade water systems grounded in electrochemical research.',
    image: `${BASE}src/assets/images/kyk02927.webp`,
    alt: 'Dr. KYK founder portrait',
  },
  {
    year: '1990s–2000s',
    location: 'Global Standards',
    title: '100% In-House Manufacturing',
    desc: 'Built vertically integrated Korean facilities designing electrolysis chambers, solid titanium-platinum plates, and power systems entirely in-house.',
    image: `${BASE}src/assets/images/kyk_cat_alkaline_1797916513739.jpg`,
    alt: 'KYK precision countertop water ionizer engineering',
  },
  {
    year: '2013',
    location: 'Pan-India Network',
    title: 'Arrival in India',
    desc: 'Launched as a 100% Indian-partner-owned organization, pairing Korean laboratory precision with nationwide installation and service care.',
    image: `${BASE}src/assets/images/kyk_hero_ionizer_1797916515134.jpg`,
    alt: 'KYK water ionizer in a modern Indian home kitchen',
  },
  {
    year: '2018',
    location: 'SNU Bundang Hospital',
    title: 'Landmark Human Clinical Trial',
    desc: 'Korea’s first IRB-approved alkaline hydrogen water clinical trial evaluated KYK water in a randomized, double-blind, placebo-controlled pilot study.',
    image: `${BASE}src/assets/images/kyk_lab_research_1797916515710.jpg`,
    alt: 'KYK clinical laboratory research and testing',
  },
  {
    year: 'Today',
    location: 'Global · India',
    title: '46+ Years of R&D Excellence',
    desc: 'Backed by over 300 international certifications, patents, and invention awards serving homes, clinics, and wellness spaces worldwide.',
    image: `${BASE}src/assets/images/kyk_molecular_h2_1797916513865.jpg`,
    alt: 'Molecular hydrogen micro-bubbles in pure water',
  },
];

export default function HeritageJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = sectionRef.current;
    const track = trackRef.current;
    const fill = fillRef.current;
    if (!root || !track || !fill) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const items = Array.from(track.querySelectorAll<HTMLElement>('.hj-step'));
    if (!items.length) return;

    const updateRailBounds = () => {
      const firstDot = items[0].querySelector<HTMLElement>('.hj-step__dot');
      const lastDot = items[items.length - 1].querySelector<HTMLElement>('.hj-step__dot');
      if (!firstDot || !lastDot) return;
      const trackRect = track.getBoundingClientRect();
      const firstRect = firstDot.getBoundingClientRect();
      const lastRect = lastDot.getBoundingClientRect();
      const top = firstRect.top - trackRect.top + firstRect.height / 2;
      const height = Math.max(0, lastRect.top - firstRect.top);
      track.style.setProperty('--rail-top', `${top}px`);
      track.style.setProperty('--rail-height', `${height}px`);
    };

    updateRailBounds();
    const ro = new ResizeObserver(updateRailBounds);
    ro.observe(track);

    const ctx = gsap.context(() => {
      gsap.fromTo(
        fill,
        { scaleY: still ? 1 : 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: track,
            start: 'top 55%',
            end: 'bottom 55%',
            scrub: still ? false : 0.35,
          },
        },
      );

      items.forEach((item, index) => {
        ScrollTrigger.create({
          trigger: item,
          start: 'top 58%',
          end: 'bottom 58%',
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, root);

    return () => {
      ctx.revert();
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(
      card.querySelectorAll('.hj-showcase__anim'),
      { opacity: 0, y: 14 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.045, ease: 'power2.out', overwrite: 'auto' },
    );
  }, [activeIndex]);

  const active = CHAPTERS[activeIndex] ?? CHAPTERS[0];

  return (
    <section
      ref={sectionRef}
      className="hj-section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="hj-head">
          <h2 id="about-heading" className="section-title">
            Heritage
          </h2>
        </div>

        <div className="hj-journey">
          <div className="hj-journey__layout">
            {/* Left: Precision Stroke + Dots Track */}
            <div ref={trackRef} className="hj-steps" role="group" aria-label="KYK history timeline">
              <div className="hj-rail" aria-hidden="true">
                <div ref={fillRef} className="hj-rail__fill" />
              </div>

              {CHAPTERS.map((item, idx) => {
                const isActive = idx === activeIndex;
                const isPast = idx < activeIndex;
                return (
                  <button
                    key={item.year}
                    type="button"
                    className={`hj-step${isActive ? ' is-active' : ''}${isPast ? ' is-past' : ''}`}
                    aria-current={isActive ? 'step' : undefined}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className="hj-step__dot" aria-hidden="true" />
                    <span className="hj-step__body">
                      <span className="hj-step__meta">{item.location}</span>
                      <span className="hj-step__year">{item.year}</span>
                      <span className="hj-step__title">{item.title}</span>
                      <span className="hj-step__desc">{item.desc}</span>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Sticky Year Card with Full Right-Side Image & Light White Fade */}
            <div className="hj-showcase-wrap">
              <div ref={cardRef} className="hj-showcase" aria-live="polite">
                <div className="hj-showcase__media" aria-hidden="true">
                  {CHAPTERS.map((ch, idx) => (
                    <img
                      key={ch.year}
                      src={ch.image}
                      alt=""
                      className={`hj-showcase__img${idx === activeIndex ? ' is-active' : ''}`}
                      loading="lazy"
                      decoding="async"
                    />
                  ))}
                  <div className="hj-showcase__fade" />
                </div>

                <div className="hj-showcase__content">
                  <div className="hj-showcase__top hj-showcase__anim">
                    <span className="hj-showcase__meta">{active.location}</span>
                  </div>

                  <div className="hj-showcase__year hj-showcase__anim">{active.year}</div>

                  <div className="hj-showcase__divider" aria-hidden="true" />

                  <h3 className="hj-showcase__title hj-showcase__anim">{active.title}</h3>
                  <p className="hj-showcase__desc hj-showcase__anim">{active.desc}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
