import './HydrogenAirSection.css';

const VIDEO_ID = '7o1t5YfbjPg';
const EMBED_SRC = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?playlist=${VIDEO_ID}&autohide=1&autoplay=1&mute=1&controls=0&disablekb=1&enablejsapi=1&fs=0&loop=1&rel=0&showinfo=0&playsinline=1`;

export default function HydrogenAirSection() {
  return (
    <section id="hydrogen-air" aria-labelledby="hydrogen-air-heading">
      <div className="container">
        <div className="hydrogen-air__grid">
          <div className="hydrogen-air__content">
            <h2 id="hydrogen-air-heading" className="section-title">
              KYK Generation II
            </h2>
            <p className="hydrogen-air__desc">
              South Korean medical-grade alkaline and hydrogen water engineering in a sleek countertop silhouette. Built with solid titanium-platinum plates, dual complex filtration, and live digital pH readouts for effortless everyday hydration.
            </p>
            <div className="hydrogen-air__stats">
              <div>
                <strong>7 Plates</strong>
                <span>Solid titanium-platinum</span>
              </div>
              <div>
                <strong>Dual Filters</strong>
                <span>8,000 L + 10,000 L capacity</span>
              </div>
            </div>
            <div className="hydrogen-air__actions">
              <button
                type="button"
                className="btn btn--primary"
                data-open-modal="demo-modal"
                data-book-model="KYK Generation II / Special K1"
              >
                <span>Book a Free Demo</span>
                <i className="ri-arrow-right-line" aria-hidden="true" />
              </button>
              <a
                href="https://www.kykindia.com/product-kyk-generation2/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                <span>Explore Model</span>
              </a>
            </div>
          </div>

          <div className="hydrogen-air__video">
            <img
              src={`${import.meta.env.BASE_URL}assets/hydrogen-air-poster.jpg`}
              alt=""
              className="hydrogen-air__poster"
              loading="lazy"
            />
            <iframe
              id="youtube_b48a"
              className="hydrogen-air__iframe"
              title="KYK Generation2 (Hydrogen Water Ionizer)"
              src={EMBED_SRC}
              tabIndex={-1}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
