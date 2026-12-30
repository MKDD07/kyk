import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function initStoryFlow() {
  const story = document.getElementById('story-flow');
  const banner = story?.querySelector<HTMLElement>('.legacy-parallax');
  const history = document.getElementById('heritage-root');
  const technology = document.getElementById('technology-root');
  if (!story || !banner || !history || !technology) return;

  const media = gsap.matchMedia();
  media.add('(prefers-reduced-motion: no-preference)', () => {
    // Leave the spacer at its natural height so the next panel covers the pin.
    function overlap(panel: HTMLElement, next: HTMLElement, start: () => string) {
      return gsap.timeline({
        defaults: { ease: 'none', duration: 1 },
        scrollTrigger: {
          trigger: panel,
          pin: true,
          pinSpacing: false,
          start,
          endTrigger: next,
          end: 'top top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    }

    const cover = overlap(banner, history, () =>
      banner.offsetHeight > innerHeight - 80 ? 'bottom bottom' : 'top 80px',
    );
    cover.fromTo('.legacy-parallax__bg', { scale: 1.01 }, { scale: 1.12, yPercent: 4 }, 0)
      .to('.legacy-parallax__fg', { yPercent: -24, opacity: 0, duration: 0.72 }, 0)
      .to(banner, { '--legacy-fade': 1, duration: 0.6 }, 0);

    // Wait until the final year has crossed the reading line before pinning.
    overlap(history, technology, () => 'bottom 54%')
      .to('#about', { opacity: 0.35, y: -32 }, 0);
    // Sample a traveling wave with matching tangents across the entire edge.
    const depth = () => parseFloat(getComputedStyle(technology).paddingTop);
    let size = depth();
    let width = technology.offsetWidth;
    let height = technology.offsetHeight;
    const wave = (progress: number) => {
      if (progress === 1) return 'none';
      const amplitude = size * 0.32 * Math.sin(Math.PI * progress);
      const baseline = size * (1 - progress);
      const step = width / 8;
      const phaseStep = Math.PI / 4;
      const phase = -progress * Math.PI * 1.65;
      const level = (angle: number) => baseline + amplitude * Math.sin(angle);
      const tangent = (angle: number) => amplitude * Math.cos(angle) * phaseStep / 3;
      let path = `M0 ${level(phase)}`;
      for (let i = 0; i < 8; i++) {
        const a = phase + i * phaseStep;
        const b = a + phaseStep;
        path += ` C${step * (i + 1/3)} ${level(a) + tangent(a)}`;
        path += ` ${step * (i + 2/3)} ${level(b) - tangent(b)} ${step * (i + 1)} ${level(b)}`;
      }
      return `path("${path} V${height} H0 Z")`;
    };
    const panelColor = gsap.utils.interpolate('#ffffff', '#10141c');
    const render = ({ progress }: ScrollTrigger) => {
      technology.style.clipPath = wave(progress);
      const dark = gsap.utils.clamp(0, 1, (progress - 0.32) / 0.68);
      technology.style.backgroundColor = panelColor(dark);
    };
    ScrollTrigger.create({
      trigger: technology,
      start: () => `top bottom-=${depth()}`,
      end: 'top top',
      onRefresh: trigger => {
        size = depth();
        width = technology.offsetWidth;
        height = technology.offsetHeight;
        render(trigger);
      },
      onUpdate: render,
    });
    // React mounts and font swaps can move the pins after the first frame.
    let frame = 0;
    const refresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      });
    };
    const sizes = new ResizeObserver(refresh);
    for (const id of ['hydrogen-section-root', 'about', 'technology', 'product-categories']) {
      const section = document.getElementById(id);
      if (section) sizes.observe(section);
    }
    document.fonts.addEventListener('loadingdone', refresh);
    refresh();
    return () => {
      sizes.disconnect();
      document.fonts.removeEventListener('loadingdone', refresh);
      cancelAnimationFrame(frame);
      technology.style.removeProperty('clip-path');
      technology.style.removeProperty('background-color');
    };
  }, story);

  if (import.meta.hot) import.meta.hot.dispose(() => media.revert());
}
