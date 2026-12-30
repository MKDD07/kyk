import { useEffect, useRef } from 'react';

// Glass shading adapted from Water bubbles (1).html. Paint once at high
// resolution and reuse the same image for every bubble.
function makeSprite(size: number){
  const s = document.createElement('canvas'); s.width = s.height = size;
  const g = s.getContext('2d')!, img = g.createImageData(size,size), R = size/2;
  const mix = (a: number, b: number, t: number) => a+(b-a)*t;
  const step = (a: number, b: number, v: number) => { const t = Math.min(1,Math.max(0,(v-a)/(b-a))); return t*t*(3-2*t); };
  for (let j=0;j<size;j++) for (let i=0;i<size;i++){
    const x = (i+.5-R)/R, y = (R-j-.5)/R, rr = x*x+y*y, d = Math.sqrt(rr);
    if (d >= 1) continue;
    const z = Math.sqrt(1-rr);
    const rim = step(.3,.98,rr), band = step(.3,.7,rr)*(1-step(.75,.96,rr));
    const spec = Math.pow(Math.max(0,-.45*x+.65*y+.61*z), 90);
    const low = Math.pow(Math.max(0,.5*x-.72*y+.48*z), 14);
    const base = [mix(232,70,rim), mix(245,128,rim), mix(250,156,rim)];
    const o = (j*size+i)*4;
    for (let c=0;c<3;c++){
      let v = base[c] - band*22 + low*[60,100,105][c];
      img.data[o+c] = mix(v, 255, Math.min(1,spec*1.2));
    }
    const a = Math.max(.12 + .8*rim, spec, low*.6);
    img.data[o+3] = 255*Math.min(1,a)*(1-step(.96,1,d));
  }
  g.putImageData(img,0,0);
  return s;
}

export function WaterBubbles() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = layer.current!;
    const sprite = makeSprite(64).toDataURL();
    const resize = new ResizeObserver(([{ contentRect: { width, height } }]) => {
      const count = Math.min(88, Math.ceil(width * height / 36000));
      const bubbles = Array.from({ length: count }, (_, index) => {
        const bubble = document.createElement('span');
        const size = 5 + Math.random() ** 2 * 14;
        const duration = height / (10 + size * 0.75);
        bubble.style.backgroundImage = 'url(' + sprite + ')';
        bubble.style.width = size + 'px';
        bubble.style.left = Math.random() * 100 + '%';
        bubble.style.opacity = String(0.25 + Math.random() * 0.35);
        bubble.style.animationDuration = duration + 's, ' + (4 + Math.random() * 4) + 's';
        bubble.style.animationDelay = -duration * (index + Math.random()) / count + 's';
        return bubble;
      });
      host.replaceChildren(...bubbles);
    });
    const visibility = new IntersectionObserver(([entry]) => {
      host.classList.toggle('is-visible', entry.isIntersecting);
    });
    resize.observe(host);
    visibility.observe(host);
    return () => {
      resize.disconnect();
      visibility.disconnect();
      host.replaceChildren();
    };
  }, []);

  return <div className="ts-bubbles" ref={layer} aria-hidden="true" />;
}
