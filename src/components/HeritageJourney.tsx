import { useEffect, useRef } from 'react';
import './HeritageJourney.css';

interface Chapter {
  year: string;
  location: string;
  title: string;
  desc: string;
}

const PILLARS = [
  {
    title: 'Global Presence',
    desc: 'Headquartered in South Korea; trusted across India, Asia, Europe & North America.',
  },
  {
    title: 'Dr. KYK Institute',
    desc: '46+ years of water-science R&D, patents, and university hospital trials.',
  },
  {
    title: 'In-House Craft',
    desc: '100% in-house Korean manufacturing under ISO 13485 & US FDA registration.',
  },
] as const;

const CHAPTERS: Chapter[] = [
  {
    year: '1980',
    location: 'Seoul, South Korea',
    title: 'Foundation in South Korea',
    desc: 'Established by water scientist Dr. KYK with a singular vision: engineer medical-grade water systems grounded in electrochemical research.',
  },
  {
    year: '1990s–2000s',
    location: 'South Korea',
    title: '100% In-House Manufacturing',
    desc: 'Built vertically integrated Korean facilities designing electrolysis chambers, solid titanium-platinum plates, and power systems entirely in-house.',
  },
  {
    year: '2013',
    location: 'New Delhi, India',
    title: 'Arrival in India',
    desc: 'Launched as a 100% Indian-partner-owned organization, pairing Korean laboratory precision with nationwide installation and service care.',
  },
  {
    year: '2018',
    location: 'Seoul National University Hospital',
    title: 'Landmark Human Clinical Trial',
    desc: 'IRB-approved clinical research evaluated KYK alkaline-reduced water in a randomized, double-blind, placebo-controlled pilot trial.',
  },
  {
    year: 'Today',
    location: 'Global · India',
    title: '46+ Years of R&D Excellence',
    desc: 'Backed by over 300 international certifications, patents, and invention awards serving homes, clinics, and wellness spaces worldwide.',
  },
];

type GsapLike = {
  registerPlugin?: (...args: unknown[]) => void;
  from: (t: Element | NodeListOf<Element> | Element[], v: object) => void;
  fromTo: (t: Element | NodeListOf<Element> | Element[], from: object, to: object) => void;
};

export default function HeritageJourney() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const init = () => {
      const win = window as Window & { gsap?: GsapLike; ScrollTrigger?: unknown };
      if (!win.gsap || !win.ScrollTrigger) return;
      win.gsap.registerPlugin?.(win.ScrollTrigger);
      win.gsap.from(root.querySelectorAll('.hj-copy, .hj-media, .hj-pillar'), {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: { trigger: root, start: 'top 84%', once: true },
      });

      // Vertical progress line follows scroll through the journey cards
      const spineFill = root.querySelector('.hj-spine__fill');
      const timeline = root.querySelector('.hj-timeline-cards');
      if (spineFill && timeline) {
        win.gsap.fromTo(
          spineFill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 70%',
              end: 'bottom 60%',
              scrub: 0.4,
            },
          },
        );
      }

      root.querySelectorAll('.hj-tcard').forEach((card) => {
        win.gsap!.from(card, {
          y: 24,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: { trigger: card, start: 'top 86%', once: true },
        });
      });
    };
    if ((window as Window & { gsap?: GsapLike }).gsap) {
      init();
      return;
    }
    window.addEventListener('load', init, { once: true });
    return () => window.removeEventListener('load', init);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="hj-section"
      id="about"
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="hj-grid">
          <div className="hj-copy">
            <h2 id="about-heading" className="hj-title">
              Four decades of Korean engineering. Founded by Dr. KYK (Kim Young-Kwi), Water Scientist.
            </h2>
            <p className="hj-text">
              In 1980, water scientist Dr. KYK established KYK Co. Ltd. in South Korea around a simple conviction: the quality of daily water shapes the longevity of every household. Unlike assembled consumer purifiers, KYK designs, tests, and manufactures every critical component 100% in-house.
            </p>
            <p className="hj-text">
              From pioneering medical-grade electrolysis chambers to securing over 300 international certifications, patents, and invention awards, KYK arrived in India in 2013 as a 100% Indian-partner-owned organization — pairing Korean laboratory precision with nationwide Indian care.
            </p>
          </div>

          <button
            type="button"
            className="hj-media"
            data-open-modal="video-modal"
            aria-label="Play KYK Research and Development film"
          >
            <img
              src={`${import.meta.env.BASE_URL}src/assets/images/kyk02927.webp`}
              alt="Dr. KYK (Kim Young-Kwi) — Water Scientist and Founder"
              width="1066"
              height="1600"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            <span className="hj-media__caption">
              <strong>Dr. KYK (Kim Young-Kwi) — Water Scientist &amp; Founder</strong>
              <span>South Korean Research &amp; Development · Est. 1980</span>
            </span>
          </button>
        </div>

        <div className="hj-pillars">
          {PILLARS.map((p) => (
            <div key={p.title} className="hj-pillar">
              <strong>{p.title}</strong>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>

        <div className="hj-journey">
          <div className="hj-journey__head">
            <h3 className="section-title section-title--md">
              From Seoul Research Lab to Discerning Indian Homes
            </h3>
          </div>

          <div className="hj-timeline-cards">
            <div className="hj-spine" aria-hidden="true">
              <div className="hj-spine__fill" />
            </div>

            {CHAPTERS.map((item) => (
              <article key={item.year} className="hj-tcard">
                <div className="hj-tcard__when">
                  <span className="hj-tcard__year">{item.year}</span>
                  <span className="hj-tcard__loc">{item.location}</span>
                </div>
                <h4 className="hj-tcard__title">{item.title}</h4>
                <p className="hj-tcard__desc">{item.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
