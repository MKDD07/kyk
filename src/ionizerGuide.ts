import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initIonizerGuideWipe() {
  const section = document.getElementById('ionizer-guide');
  if (!section) return;

  const nextImg = section.querySelector<HTMLElement>('.ig-img--next');
  const basePanel = section.querySelector<HTMLElement>('.ig-panel--base');
  const nextPanel = section.querySelector<HTMLElement>('.ig-panel--next');
  if (!nextImg || !basePanel || !nextPanel) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  // Ensure second panel starts ready for smooth text transition
  gsap.set(nextPanel, {
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 0,
    y: 24,
  });

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'center center',
      end: '+=160%',
      pin: true,
      pinSpacing: true,
      scrub: 0.6,
      anticipatePin: 1,
    },
  });

  // 0 → 0.25: hold on first image & first text so user can read comfortably
  tl.to({}, { duration: 0.25 });

  // 0.25 → 0.75: wipe second image from top to bottom + animate text transition
  tl.fromTo(
    nextImg,
    { clipPath: 'inset(0% 0% 100% 0%)' },
    { clipPath: 'inset(0% 0% 0% 0%)', ease: 'power1.inOut', duration: 0.5 },
    0.25,
  )
    .to(
      basePanel,
      { opacity: 0, y: -24, ease: 'power2.in', duration: 0.22 },
      0.25,
    )
    .to(
      nextPanel,
      { opacity: 1, y: 0, ease: 'power2.out', duration: 0.28 },
      0.47,
    );

  let showingNext = false;
  tl.eventCallback('onUpdate', () => {
    const next = tl.progress() >= 0.47;
    if (showingNext === next) return;
    showingNext = next;
    const outgoing = next ? basePanel : nextPanel;
    const incoming = next ? nextPanel : basePanel;
    incoming.inert = false;
    incoming.removeAttribute('aria-hidden');
    if (outgoing.contains(document.activeElement)) {
      incoming.querySelector('button')?.focus({ preventScroll: true });
    }
    outgoing.inert = true;
    outgoing.setAttribute('aria-hidden', 'true');
  });

  // 0.75 → 1.0: hold on second image & second text before unpinning
  tl.to({}, { duration: 0.25 });
}

export function initPillarsParallax() {
  const section = document.querySelector<HTMLElement>('.hero-pillars');
  if (!section) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const items = section.querySelectorAll<HTMLElement>('.hero-feature');
  if (!items.length) return;

  items.forEach((item, index) => {
    const offset = 18 + index * 10;
    gsap.fromTo(
      item,
      { y: offset, opacity: 0.7 },
      {
        y: -offset * 0.35,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 95%',
          end: 'bottom 25%',
          scrub: 0.8,
        },
      },
    );
  });
}

export function initFooterParallax() {
  const footer = document.querySelector<HTMLElement>('.site-footer');
  if (!footer) return;

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }

  const bg = footer.querySelector<HTMLElement>('.site-footer__parallax');
  const inner = footer.querySelector<HTMLElement>('.site-footer__inner');

  if (bg) {
    gsap.fromTo(
      bg,
      { yPercent: -14 },
      {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: footer,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.6,
        },
      },
    );
  }

  if (inner) {
    gsap.fromTo(
      inner,
      { y: 32, opacity: 0.88 },
      {
        y: 0,
        opacity: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: footer,
          start: 'top 98%',
          end: 'top 45%',
          scrub: 0.6,
        },
      },
    );
  }
}
