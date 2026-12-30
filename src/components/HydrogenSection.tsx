import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HydrogenSection.css';

gsap.registerPlugin(ScrollTrigger);

const COPY =
  'Hydrogen water which is useful, beautiful and mysterious can\u2019t be seen or touched, but hydrogen water contains such hydrogen abundantly.';
const WORDS = COPY.split(/\s+/);

const START_VALUE = '1000';
const END_VALUE = '1575';

// Bubble shader: clear centre, blue rim, two specular highlights
const VERTEX_SHADER = `
  varying vec2 v;
  void main() {
    v = uv * 2. - 1.;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

const FRAGMENT_SHADER = `
  varying vec2 v;
  uniform float body, rim;
  void main() {
    float d = length(v);
    if (d > 1.) discard;
    float edge = pow(d, 5.);
    float aa = 1. - smoothstep(.95, 1., d);
    vec3 c = mix(vec3(.78, .92, 1.), vec3(.27, .63, .88), edge);
    float hi = smoothstep(.3, .05, length((v - vec2(-.4, .45)) * vec2(1., 1.5)));
    float lo = smoothstep(.55, .9, d) * smoothstep(.3, .9, dot(normalize(v + .0001), vec2(.6, -.8)));
    c = mix(c, vec3(1.), clamp(hi + lo * .8, 0., 1.));
    gl_FragColor = vec4(c, clamp(body + edge * rim + hi + lo * .5, 0., 1.) * aa);
  }
`;

// Pale solid H bar rects centered around origin (0, 0)
const H_RECTS: Array<[number, number, number, number]> = [
  [-90, -118, 56, 236],
  [34, -118, 56, 236],
  [-36, -20, 72, 48],
];

const HERO_BUBBLES: Array<[number, number, number]> = [
  [-64, -83, 25],
  [-64, -13, 31],
  [-76, 70, 22],
  [-49, 104, 19],
  [64, -56, 24],
  [61, 42, 28],
  [71, 100, 18],
  [-12, -8, 19],
  [20, 17, 14],
  [-52, -108, 12],
];

function OdometerDigit({
  from,
  to,
  active,
  index,
  reducedMotion,
}: {
  from: number;
  to: number;
  active: boolean;
  index: number;
  reducedMotion: boolean;
}) {
  const digits = Array.from({ length: 10 }, (_, i) => i);
  const target = active ? to : from;
  const shouldAnimate = active && !reducedMotion && from !== to;

  return (
    <span className="hw-odo-digit" aria-hidden="true">
      <span className="hw-odo-spacer">8</span>
      <span className="hw-odo-inner">
        <span
          className="hw-odo-ribbon"
          style={{
            transform: `translateY(${-target * 10}%)`,
            transition: shouldAnimate
              ? `transform 2s cubic-bezier(0.22, 1, 0.36, 1) ${index * 0.06}s`
              : 'none',
          }}
        >
          {digits.map((d) => (
            <span key={d} className="hw-odo-val">
              {d}
            </span>
          ))}
        </span>
      </span>
    </span>
  );
}

export function HydrogenSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  const arcRef = useRef<SVGCircleElement>(null);
  const [meterActive, setMeterActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const box = sectionRef.current;
    const visual = visualRef.current;
    const arc = arcRef.current;
    if (!box || !visual || !arc) return;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setReducedMotion(still);
    if (still) {
      setMeterActive(true);
    }

    // Centered Three.js WebGL camera around the bubble H
    const VIEW = 260;
    const scene = new THREE.Scene();
    const cam = new THREE.OrthographicCamera(-VIEW, VIEW, VIEW, -VIEW, -1000, 1000);
    const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    gl.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    gl.domElement.className = 'hw-canvas';
    visual.appendChild(gl.domElement);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const makeMat = (body: number, rim: number) => {
      const m = new THREE.ShaderMaterial({
        vertexShader: VERTEX_SHADER,
        fragmentShader: FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        uniforms: {
          body: { value: body },
          rim: { value: rim },
        },
      });
      materials.push(m);
      return m;
    };

    const quad = new THREE.PlaneGeometry(2, 2);
    geometries.push(quad);

    const createBubble = (
      x: number,
      y: number,
      r: number,
      mat: THREE.Material,
      parent: THREE.Object3D,
      order: number,
    ) => {
      const mesh = new THREE.Mesh(quad, mat);
      mesh.position.set(x, -y, 0);
      mesh.scale.set(r, r, 1);
      mesh.renderOrder = order;
      parent.add(mesh);
      return mesh;
    };

    const art = new THREE.Group();
    scene.add(art);

    const glass = makeMat(0.12, 0.5);
    const clear = makeMat(0.22, 0.75);
    const smallMat = makeMat(0.35, 0.65);

    const sphere = createBubble(0, 0, 215, glass, art, 0);

    // Pale solid H behind the bubbles
    const fill = new THREE.MeshBasicMaterial({
      color: 0x8ecbee,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });
    materials.push(fill);

    H_RECTS.forEach(([x, y, w, h]) => {
      const geo = new THREE.PlaneGeometry(w, h);
      geometries.push(geo);
      const mesh = new THREE.Mesh(geo, fill);
      mesh.position.set(x + w / 2, -y - h / 2, 0);
      mesh.renderOrder = 2;
      art.add(mesh);
    });

    // Seeded bubble particles that assemble into the H
    let s = 7;
    const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);

    interface BubbleParticle {
      m: THREE.Mesh;
      x: number;
      y: number;
      r: number;
      sx: number;
      sy: number;
      delay: number;
      phase: number;
    }

    const parts: BubbleParticle[] = [];
    const addPart = (x: number, y: number, r: number) => {
      const a = rnd() * 6.283;
      const d = 150 + rnd() * 210;
      parts.push({
        m: createBubble(x, y, r, r > 12 ? clear : smallMat, art, 3),
        x,
        y: -y,
        r,
        sx: x + Math.cos(a) * d,
        sy: -(y + Math.sin(a) * d),
        delay: rnd() * 0.35,
        phase: rnd() * 6.283,
      });
    };

    HERO_BUBBLES.forEach(([x, y, r]) => addPart(x, y, r));
    H_RECTS.forEach(([x, y, w, h]) => {
      for (let i = 0; i < (w * h) / 210; i++) {
        const r = 3 + rnd() * rnd() * 10;
        addPart(
          x + r * 0.6 + rnd() * (w - r * 1.2),
          y + r * 0.6 + rnd() * (h - r * 1.2),
          r,
        );
      }
    });

    const state = { p: still ? 1 : 0 };

    const fit = () => {
      const w = visual.clientWidth;
      const h = visual.clientHeight;
      if (w > 0 && h > 0) {
        gl.setSize(w, h, false);
        const aspect = w / h;
        cam.left = -VIEW * aspect;
        cam.right = VIEW * aspect;
        cam.top = VIEW;
        cam.bottom = -VIEW;
        cam.updateProjectionMatrix();
      }
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(visual);

    const onTick = (t: number) => {
      parts.forEach((o) => {
        let k = Math.min(Math.max((state.p - o.delay) / 0.65, 0), 1);
        k = 1 - Math.pow(1 - k, 3);
        const f = still ? 0 : Math.sin(t * 1.4 + o.phase) * 4;
        const dx = still ? 0 : Math.cos(t + o.phase) * 2.5;
        o.m.position.set(
          o.sx + (o.x - o.sx) * k + dx,
          o.sy + (o.y - o.sy) * k + f,
          0,
        );
        const r = o.r * (0.5 + 0.5 * k);
        o.m.scale.set(r, r, 1);
      });
      sphere.position.y = still ? 0 : Math.sin(t * 0.8) * 6;
      fill.opacity = 0.3 * Math.max(0, (state.p - 0.6) / 0.4);
      gl.render(scene, cam);
    };

    gsap.ticker.add(onTick);

    const ctx = gsap.context(() => {
      if (!still) {
        gsap.to(state, {
          p: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: box,
            start: 'top 85%',
            end: 'bottom 35%',
            scrub: 1,
          },
        });

        gsap.from('.hw-word', {
          opacity: 0,
          y: 12,
          stagger: 0.035,
          duration: 0.55,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: box,
            start: 'top 78%',
            toggleActions: 'play none none reverse',
          },
        });

        gsap.fromTo(
          '.hw-right',
          { opacity: 0, y: 36, scale: 0.95 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: box,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          },
        );

        gsap.fromTo(
          '.hw-pill',
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            stagger: 0.12,
            duration: 0.55,
            ease: 'power2.out',
            delay: 0.2,
            scrollTrigger: {
              trigger: box,
              start: 'top 78%',
              toggleActions: 'play none none reverse',
            },
          },
        );

        gsap.fromTo(
          arc,
          { attr: { 'stroke-dashoffset': 75 } },
          {
            attr: { 'stroke-dashoffset': 0 },
            ease: 'none',
            scrollTrigger: {
              trigger: box,
              start: 'top 85%',
              end: 'bottom 35%',
              scrub: 1,
            },
          },
        );
      }

      ScrollTrigger.create({
        trigger: box,
        start: 'top 75%',
        onEnter: () => setMeterActive(true),
        onEnterBack: () => setMeterActive(true),
        onLeaveBack: () => setMeterActive(false),
      });
    }, box);

    if (still) {
      arc.setAttribute('stroke-dashoffset', '0');
    }

    return () => {
      ctx.revert();
      gsap.ticker.remove(onTick);
      ro.disconnect();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      gl.dispose();
      if (gl.domElement.parentNode === visual) {
        visual.removeChild(gl.domElement);
      }
    };
  }, []);

  const fromDigits = START_VALUE.split('').map(Number);
  const toDigits = END_VALUE.split('').map(Number);

  return (
    <section id="hydrogen" aria-label="Dissolved molecular hydrogen">
      <div className="container">
        <div ref={sectionRef} className="hw-stage">
          {/* Left: Editorial Copy */}
          <div className="hw-left">
            <h2 className="hw-title section-title"><span className="heading-accent">Invisible power</span>, dissolved in every glass.</h2>
            <p className="hw-copy">
              {WORDS.map((word, i) => (
                <span key={`${word}-${i}`}>
                  <span className="hw-word">{word}</span>
                  {i < WORDS.length - 1 ? ' ' : ''}
                </span>
              ))}
            </p>
            <div className="hw-specs">
              <div className="hw-spec">
                <strong>DuPont Nafion™</strong>
                <span>Proton-exchange membrane</span>
              </div>
              <div className="hw-spec">
                <strong>Zero Ozone</strong>
                <span>Pure H₂ micro-bubbles</span>
              </div>
            </div>
          </div>

          {/* Center: WebGL Soap-Bubble H */}
          <div ref={visualRef} className="hw-visual" aria-hidden="true" />

          {/* Right: Telemetry Gauge Card */}
          <div className="hw-right">
            <div className="hw-meter">
              <svg viewBox="0 0 250 250" aria-hidden="true">
                <defs>
                  <linearGradient id="hw-meter-grad" x1="0" y1="1" x2="1" y2="0">
                    <stop stopColor="#9fdcf5" />
                    <stop offset="1" stopColor="#1769b0" />
                  </linearGradient>
                </defs>
                <g transform="rotate(135 125 125)">
                  <circle
                    cx="125"
                    cy="125"
                    r="116"
                    pathLength="100"
                    stroke="#e6f0f7"
                    strokeWidth="4"
                    strokeDasharray="75 100"
                  />
                  <circle
                    ref={arcRef}
                    cx="125"
                    cy="125"
                    r="116"
                    pathLength="100"
                    stroke="url(#hw-meter-grad)"
                    strokeWidth="8"
                    strokeDasharray="75 100"
                    strokeDashoffset="75"
                  />
                </g>
              </svg>

              <div className="hw-val">
                <span className="hw-val__label">Maximum</span>
                <div
                  className="hw-num"
                  role="img"
                  aria-label={`${meterActive ? END_VALUE : START_VALUE} ppb dissolved hydrogen`}
                >
                  {toDigits.map((to, i) => (
                    <OdometerDigit
                      key={i}
                      from={fromDigits[i] ?? 0}
                      to={to}
                      active={meterActive}
                      index={i}
                      reducedMotion={reducedMotion}
                    />
                  ))}
                </div>
                <span className="hw-val__unit">ppb dissolved H₂</span>
              </div>
            </div>

            <div className="hw-meter-meta">
              <span className="hw-pill">Lab-tested output</span>
              <span className="hw-pill">Neutral drinking pH</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HydrogenSection;
