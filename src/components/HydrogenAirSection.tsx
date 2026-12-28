import './HydrogenAirSection.css';

const VIDEO_ID = 'XzdGziL_Xb8';
const EMBED_SRC = `https://www.youtube.com/embed/${VIDEO_ID}?playlist=${VIDEO_ID}&autohide=1&autoplay=1&mute=1&controls=0&disablekb=1&enablejsapi=1&fs=0&loop=1&rel=0&showinfo=0&playsinline=1`;

export default function HydrogenAirSection() {
  return (
    <section
      className="section"
      id="hydrogen-air"
      aria-labelledby="hydrogen-air-heading"
    >
      <div className="container">
        <div className="h2-band hydrogen-air__band">
          <div className="h2-band__content">
            <h2 id="hydrogen-air-heading" className="section-title">
              Hydrogen Air Inhalation
            </h2>
            <p className="section-lead">
              Discover a new way to experience KYK hydrogen technology. Designed for
              convenient hydrogen air inhalation at home.
            </p>
            <div className="hydrogen-air__actions">
              <button
                type="button"
                className="btn btn--primary"
                data-open-modal="demo-modal"
                data-book-model="KYK Higen A1"
              >
                <span>Book a Free Demo</span>
                <i className="ri-arrow-right-line" aria-hidden="true" />
              </button>
              <a
                href="https://www.kykindia.com/hydrogen-air/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <span>Explore Models</span>
              </a>
            </div>
          </div>

          <div className="h2-band__media">
            <div className="media-frame hydrogen-air__video">
              <img
                src={`${import.meta.env.BASE_URL}assets/hydrogen-air-poster.jpg`}
                alt="Minimalist home wellness interior featuring pure water micro-bubbles"
                className="hydrogen-air__poster"
                loading="lazy"
              />
              <iframe
                id="youtube_b48a"
                className="hydrogen-air__iframe"
                title="KYK Hydrogen Air Inhalation"
                src={EMBED_SRC}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
