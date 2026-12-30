import { useEffect, useRef } from 'react';
import './EsteemedClients.css';

interface ClientPerson {
  name: string;
  role: string;
  logo?: string;
  photo?: string;
  initials: string;
}

const BASE = import.meta.env.BASE_URL;

const CLIENTS: ClientPerson[] = [
  { name: 'Mr. Sanjeev Bajaj', role: 'Director, Bajaj Group', photo: 'sanjeev-bajaj.jpg', initials: 'SB' },
  { name: 'Mr. Atul Punj', role: 'MD, Punj Lloyd', photo: 'atul-punj.jpg', initials: 'AP' },
  { name: 'Mr. Sunil Bharti Mittal', role: 'Chairman, Airtel', photo: 'sunil-mittal.jpg', initials: 'SM' },
  { name: 'Mr. Gautam Singhania', role: 'Owner, Raymond', photo: 'gautam-singhania.jpg', initials: 'GS' },
  { name: 'Mr. Harry Dhaul', role: 'MD, IPPAI', photo: 'harry-dhaul.webp', initials: 'HD' },
  { name: 'Mr. Ashok Meattle', role: 'MD, PBC', logo: 'pagarpur.png', initials: 'AM' },
  { name: 'Mr. Bhartiya', role: 'Owner, Hindustan Times', photo: 'bhartia.jpg', initials: 'HT' },
  { name: 'Mr. Naveen Jindal', role: 'Chairman, Jindal Group', photo: 'naveen-jindal.jpg', initials: 'NJ' },
  { name: 'Mr. Ajay Shriram', role: 'CMD, DCM Shriram Group', photo: 'ajay-shriram.webp', initials: 'AS' },
  { name: 'Mr. Vikram Thapar', role: 'CMD, KCT Group', photo: 'vikram-thapar.jpg', initials: 'VT' },
  { name: 'Mr. Bhupesh Baghel', role: 'Chief Minister, Chhattisgarh', photo: 'bhupesh-baghel.jpg', initials: 'BB' },
  { name: 'Mr. Munjal', role: 'MD, Hero Group', photo: 'pawan-munjal.jpg', initials: 'HM' },
];

const LOGOS: Array<{ file: string; alt: string }> = [
  { file: 'airtel.svg', alt: 'Airtel' },
  { file: 'jindal.jpg', alt: 'Jindal Group' },
  { file: 'hindustan.jpg', alt: 'Hindustan Times' },
  { file: 'jamipol.jpg', alt: 'Jamipol' },
  { file: 'finserve.jpg', alt: 'Bajaj Finserv' },
  { file: 'pagarpur.png', alt: 'Paharpur' },
  { file: 'liberty.png', alt: 'Liberty' },
  { file: 'dcm-shriram.jpg', alt: 'DCM Shriram' },
  { file: 'ippai.jpeg', alt: 'IPPAI' },
  { file: 'bajaj-capital.jpg', alt: 'Bajaj Capital' },
  { file: 'dlf.jpeg', alt: 'DLF' },
  { file: 'weikfield.png', alt: 'Weikfield' },
  { file: 'punj-lloyd.png', alt: 'Punj Lloyd' },
  { file: 'goldiee.png', alt: 'Goldiee' },
  { file: 'raymond.png', alt: 'Raymond' },
  { file: 'gionee.png', alt: 'Gionee' },
  { file: 'jindal-saw.png', alt: 'Jindal Saw' },
  { file: 'hero.jpg', alt: 'Hero Group' },
  { file: 'm2k.png', alt: 'M2K' },
];

type SwiperCtor = new (el: Element, options: object) => { destroy(): void };

export default function EsteemedClients() {
  const swiperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = swiperRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const init = () => {
      const Swiper = (window as Window & { Swiper?: SwiperCtor }).Swiper;
      if (!Swiper) return undefined;
      const instance = new Swiper(el, {
        slidesPerView: 1.8,
        spaceBetween: 20,
        loop: true,
        speed: reduce ? 0 : 600,
        grabCursor: true,
        autoplay: reduce
          ? false
          : {
              delay: 2600,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            },
        breakpoints: {
          640: { slidesPerView: 3, spaceBetween: 24 },
          960: { slidesPerView: 4, spaceBetween: 28 },
          1280: { slidesPerView: 5, spaceBetween: 32 },
        },
      });
      return () => instance.destroy();
    };

    const win = window as Window & { Swiper?: SwiperCtor };
    if (win.Swiper) {
      return init();
    }

    let cleanup: (() => void) | undefined;
    const onLoad = () => {
      cleanup = init();
    };
    window.addEventListener('load', onLoad, { once: true });
    return () => {
      window.removeEventListener('load', onLoad);
      cleanup?.();
    };
  }, []);

  return (
    <section
      id="esteemed-clients"
      className="section ec-section"
      aria-labelledby="esteemed-clients-heading"
    >
      <div className="container">
        <div className="ec-head">
          <h2 id="esteemed-clients-heading" className="section-title">
            Few of Our <span className="heading-accent">Esteemed Clients</span>
          </h2>
          <p className="ec-note">
            Leaders and owners of these organizations use KYK machines. All trademarks belong to their respective owners.
          </p>
        </div>

        {/* Full-color circular leader portrait carousel */}
        <div ref={swiperRef} className="swiper ec-swiper" aria-label="Notable KYK machine users">
          <div className="swiper-wrapper">
            {CLIENTS.map((client) => (
              <div key={client.name} className="swiper-slide ec-slide">
                <article className="ec-person">
                  <div className={`ec-person__avatar${client.photo ? ' ec-person__avatar--photo' : ''}`}>
                    {client.photo ? (
                      <img
                        src={`${BASE}assets/clients/${client.photo}`}
                        alt={client.name}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : client.logo ? (
                      <img
                        src={`${BASE}assets/clients/${client.logo}`}
                        alt={client.role}
                        loading="lazy"
                        decoding="async"
                      />
                    ) : (
                      <span className="ec-person__initials" aria-hidden="true">
                        {client.initials}
                      </span>
                    )}
                  </div>
                  <h3 className="ec-person__name">{client.name}</h3>
                  <p className="ec-person__role">{client.role}</p>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Single clean logo marquee strip */}
      <div className="ec-marquee" aria-label="Client brand logos">
        <div className="ec-marquee__track">
          {[...LOGOS, ...LOGOS].map((logo, idx) => (
            <div key={`${logo.file}-${idx}`} className="ec-marquee__item" aria-hidden={idx >= LOGOS.length}>
              <img
                src={`${BASE}assets/clients/${logo.file}`}
                alt={idx < LOGOS.length ? logo.alt : ''}
                loading="lazy"
                decoding="async"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
