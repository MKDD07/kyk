import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AlkalineWaterStage.css';

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 96;
const HEADING_WORDS = 'What kind of water are you drinking?'.split(' ');

interface Symptom {
  digit: number;
  title: string;
  desc: string;
}

const LEFT_ITEMS: Symptom[] = [
  {
    digit: 1,
    title: 'Chronic diarrhoea',
    desc: 'Helps support balance against recurring loose stools.',
  },
  {
    digit: 2,
    title: 'Abnormal gut fermentation',
    desc: 'Targets gas and bloating from poor food breakdown.',
  },
];

const RIGHT_ITEMS: Symptom[] = [
  {
    digit: 3,
    title: 'Indigestion',
    desc: 'Eases heaviness and discomfort after meals.',
  },
  {
    digit: 4,
    title: 'Excess stomach acid',
    desc: 'Soothes sour, burning gastric sensation.',
  },
];

function OdometerIndex({ digit }: { digit: number }) {
  return (
    <span className="aws-odo" aria-hidden="true">
      <span className="aws-odo__static">0</span>
      <span className="aws-odo__slot">
        <span
          className="aws-odo__reel"
          style={{ ['--target-digit' as string]: digit }}
        >
          {[0, 1, 2, 3, 4].map((n) => (
            <span key={n}>{n}</span>
          ))}
        </span>
      </span>
    </span>
  );
}

export default function AlkalineWaterStage() {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const footer = footerRef.current;
    if (!stage || !canvas || !footer) return;

    const ctx2d = canvas.getContext('2d');
    if (!ctx2d) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { f: reduce ? FRAME_COUNT - 1 : 0 };
    const base = import.meta.env.BASE_URL;

    const frames: HTMLImageElement[] = [];
    const draw = () => {
      const im = frames[Math.round(state.f)];
      if (im && im.complete && im.naturalWidth) {
        ctx2d.clearRect(0, 0, canvas.width, canvas.height);
        ctx2d.drawImage(im, 0, 0);
      }
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const im = new Image();
      im.onload = draw;
      im.src = `${base}assets/kyk-water/f${String(i + 1).padStart(3, '0')}.webp`;
      frames.push(im);
    }

    const items = stage.querySelectorAll<HTMLElement>('.aws-item');
    if (reduce) {
      items.forEach((el) => {
        el.style.setProperty('--p', '1');
        const reel = el.querySelector<HTMLElement>('.aws-odo__reel');
        if (reel) {
          const d = Number(el.dataset.digit || 0);
          reel.style.transform = `translateY(${-d * 20}%)`;
        }
      });
      return;
    }

    const gsapCtx = gsap.context(() => {
      gsap.from('.aws-title-word', {
        yPercent: 110,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: stage,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.aws-sub', {
        y: 16,
        opacity: 0,
        duration: 0.65,
        delay: 0.25,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: stage,
          start: 'top 80%',
          once: true,
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stage,
          start: 'top top',
          end: '+=180%',
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(state, { f: FRAME_COUNT - 1, duration: 10, ease: 'none', onUpdate: draw }, 0);

      // Reveal + roll odometer digit strictly in order: 01 → 02 → 03 → 04
      [0, 1, 2, 3].forEach((n, i) => {
        const el = items[n];
        if (!el) return;
        const reel = el.querySelector<HTMLElement>('.aws-odo__reel');
        const d = Number(el.dataset.digit || 0);
        const startAt = 0.8 + i * 1.9;

        tl.from(el, { autoAlpha: 0, y: 18, duration: 0.9, ease: 'power2.out' }, startAt)
          .to(el, { '--p': 1, duration: 0.9 } as gsap.TweenVars, startAt + 0.2);

        if (reel) {
          tl.fromTo(
            reel,
            { yPercent: 0 },
            { yPercent: -d * 20, duration: 1.1, ease: 'power3.out' },
            startAt + 0.1,
          );
        }
      });

      tl.from(footer, { autoAlpha: 0, duration: 1 }, 8.6);
    }, stage);

    const refreshId = requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => {
      cancelAnimationFrame(refreshId);
      gsapCtx.revert();
    };
  }, []);

  return (
    <section
      ref={stageRef}
      id="alkaline-water-stage"
      className="aws-stage"
      aria-labelledby="aws-heading"
    >
      <header className="aws-header">
        <h2 id="aws-heading" className="aws-title">
          {HEADING_WORDS.map((word, i) => (
            <span key={`${word}-${i}`} className="aws-word-mask">
              <span className="aws-title-word">{word}</span>
              {i < HEADING_WORDS.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h2>
        <p className="aws-sub">KYK alkaline water for four common digestive complaints</p>
      </header>

      <div className="aws-col aws-col--left">
        {LEFT_ITEMS.map((item) => (
          <article key={item.digit} className="aws-item" data-digit={item.digit}>
            <OdometerIndex digit={item.digit} />
            <div className="aws-item__copy">
              <h3 className="aws-item__title">{item.title}</h3>
              <p className="aws-item__desc">{item.desc}</p>
            </div>
          </article>
        ))}
      </div>

      <canvas
        ref={canvasRef}
        className="aws-canvas"
        width={720}
        height={720}
        role="img"
        aria-label="Water filling a clear glass"
      />

      <div className="aws-col aws-col--right">
        {RIGHT_ITEMS.map((item) => (
          <article key={item.digit} className="aws-item" data-digit={item.digit}>
            <OdometerIndex digit={item.digit} />
            <div className="aws-item__copy">
              <h3 className="aws-item__title">{item.title}</h3>
              <p className="aws-item__desc">{item.desc}</p>
            </div>
          </article>
        ))}
      </div>

      <footer ref={footerRef} className="aws-footer">
        <p>Drinking KYK alkaline water may help relieve these four digestive symptoms.</p>
        <small>
          Not a medicine. Consult a doctor for persistent symptoms or before use if you have kidney disease or take medication.
        </small>
      </footer>
    </section>
  );
}
