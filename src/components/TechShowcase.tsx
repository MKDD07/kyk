import { useEffect, useRef, type CSSProperties } from 'react';
import './TechShowcase.css';

interface Topic {
  num: string;
  label: string;
  title: string;
  body: string;
  image: string;
  alt: string;
  facts: Array<[string, string]>;
  showPh?: boolean;
}

const TOPICS: Topic[] = [
  {
    num: '01',
    label: 'Molecular Hydrogen',
    title: 'Pure dissolved hydrogen without ozone',
    body: 'DuPont Nafion™ proton-exchange membranes separate hydrogen gas cleanly at neutral drinking pH, producing smooth water free of ozone or metallic taste.',
    image: `${import.meta.env.BASE_URL}src/assets/images/kyk_molecular_h2_1797916513865.jpg`,
    alt: 'Pure water infused with fine molecular hydrogen micro-bubbles',
    facts: [
      ['Output', '1,570 – 1,800+ PPB dissolved H₂'],
      ['Membrane', 'DuPont Nafion™ PEM · Ozone-free'],
    ],
  },
  {
    num: '02',
    label: 'Alkaline & pH',
    title: 'Selectable electrolysis across 11 levels',
    body: 'Solid titanium-platinum plates split filtered tap water into mild alkaline drinking modes, purified neutral water, and acidic utility levels on demand.',
    image: `${import.meta.env.BASE_URL}src/assets/images/kyk_cat_alkaline_1797916513739.jpg`,
    alt: 'KYK countertop alkaline water ionizer on a modern kitchen counter',
    facts: [
      ['Plates', '5 to 11 solid titanium-platinum'],
      ['Cleaning', 'Automatic pole exchange (APEC)'],
    ],
    showPh: true,
  },
  {
    num: '03',
    label: 'Better Hydration',
    title: 'Crisp taste with negative ORP',
    body: 'Controlled electrolysis preserves natural electrolytes while lowering oxidation-reduction potential (ORP) compared to standard tap and bottled water.',
    image: `${import.meta.env.BASE_URL}src/assets/images/kyk_tech_pouring_1797916517228.jpg`,
    alt: 'Crystal-clear water pouring from a glass carafe',
    facts: [
      ['ORP Range', '-400 to -850 mV typical'],
      ['Taste', 'Light, clean daily drinking water'],
    ],
  },
  {
    num: '04',
    label: 'Daily Wellness',
    title: 'Engineered for everyday home use',
    body: 'Built in South Korea under medical-device manufacturing standards with live filter alerts, voice guidance, and long-term warranty support across India.',
    image: `${import.meta.env.BASE_URL}src/assets/images/kyk_hero_ionizer_1797916515134.jpg`,
    alt: 'KYK home water ionizer system in a minimalist kitchen',
    facts: [
      ['Warranty', '10-year plate · 5-year comprehensive'],
      ['Standards', 'ISO 13485 & Medical Device GMP'],
    ],
  },
];

type GsapLike = {
  registerPlugin?: (...args: unknown[]) => void;
  to: (t: Element, v: object) => void;
  context?: (fn: () => void, scope: Element) => { revert: () => void };
};

export default function TechShowcase() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ctx: { revert: () => void } | undefined;

    const init = () => {
      const win = window as Window & { gsap?: GsapLike; ScrollTrigger?: unknown };
      if (!win.gsap || !win.ScrollTrigger || !win.gsap.context) return;
      win.gsap.registerPlugin?.(win.ScrollTrigger);

      const cards = Array.from(root.querySelectorAll<HTMLElement>('.ts-stack-card'));
      if (!cards.length) return;

      ctx = win.gsap.context(() => {
        cards.forEach((card, i) => {
          // Scale only (opacity stays 1 so previous text never bleeds through!)
          const nextCard = cards[i + 1];
          if (nextCard) {
            win.gsap!.to(card, {
              scale: 0.95,
              ease: 'none',
              scrollTrigger: {
                trigger: nextCard,
                start: 'top 85%',
                end: 'top 20%',
                scrub: 0.6,
              },
            });
          }
        });
      }, root);
    };

    if ((window as Window & { gsap?: GsapLike }).gsap) {
      init();
    } else {
      window.addEventListener('load', init, { once: true });
    }

    return () => {
      window.removeEventListener('load', init);
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section ts-stack-section"
      id="technology"
      aria-label="Interactive Introduction to KYK Water Technology"
    >
      <div className="container">
        <div className="ts-stack-list">
          {TOPICS.map((topic, i) => (
            <article
              key={topic.num}
              className="ts-stack-card"
              style={{ '--stack-index': i } as CSSProperties}
            >
              <div className="ts-stack-card__media">
                <img
                  src={topic.image}
                  alt={topic.alt}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="ts-stack-card__body">
                <div className="ts-stack-card__meta">
                  <span className="ts-stack-card__num">
                    {topic.num} · {topic.label}
                  </span>
                </div>
                <h3 className="ts-stack-card__title">{topic.title}</h3>
                <p className="ts-stack-card__text">{topic.body}</p>

                <dl className="ts-stack-facts">
                  {topic.facts.map(([k, v]) => (
                    <div key={k} className="ts-stack-fact">
                      <dt>{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>

                {topic.showPh && (
                  <div className="ts-ph" aria-label="pH scale from 3.5 acidic to 10.5 strong alkaline">
                    <div className="ts-ph__bar" />
                    <div className="ts-ph__labels">
                      <span>3.5 Acidic</span>
                      <span>7.0 Neutral</span>
                      <span>10.5 Alkaline</span>
                    </div>
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
