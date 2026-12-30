import { useEffect, useRef, useState } from 'react';
import { allModels, catalog, modelPrice, showPhoto, contact } from '../catalog';
import { createProductCard } from '../productCard';
import './Header.css';

interface NavSubItem {
  label: string;
  href: string;
}

interface NavItem {
  label: string;
  href?: string;
  items?: NavSubItem[];
}

const PRODUCT_ITEMS: NavSubItem[] = catalog.map((cat) => ({
  label: cat.name,
  href: cat.url,
}));

const NAV_ITEMS: NavItem[] = [
  { label: 'Products', href: '#', items: PRODUCT_ITEMS },
  { label: 'Hydrogen Water', href: 'https://www.kykindia.com/why-hydrogen/', items: [
    { label: 'What Is Hydrogen Water?', href: 'https://www.kykindia.com/why-hydrogen/' },
    { label: 'How Hydrogen Works?', href: 'https://www.kykindia.com/related-hydrogen-data/' },
    { label: 'History of Hydrogen', href: 'https://www.kykindia.com/hydrogen-history/' },
    { label: 'Research Studies', href: 'https://www.kykindia.com/research-studies-on-h2/' },
    { label: 'KYK Hydrogen Products', href: 'https://www.kykindia.com/hydrogen-water-generators-with-pem/' },
    { label: 'Hydrogen Generators v/s Alkaline Ionizers', href: 'https://www.kykindia.com/hydrogen-generators-v-s-alkaline-ionizers/' },
    { label: 'FAQs', href: 'https://www.kykindia.com/frequently-asked-questions/' },
  ] },
  { label: 'Health Benefits', href: 'https://www.kykindia.com/health-benefits/', items: [
    { label: 'Benefits of KYK Water', href: 'https://www.kykindia.com/health-benefits/' },
    { label: 'Uses Of Alkaline Water', href: 'https://www.kykindia.com/uses-applications-of-kyks-alkaline-ionized-water/' },
    { label: 'Alkaline Benefits', href: 'https://www.kykindia.com/scientific-studies/' },
    { label: 'Hydrogen Benefits', href: 'https://www.kykindia.com/research-studies-on-h2/' },
    { label: 'Human Clinical Trials', href: 'https://www.kykindia.com/clinical-certification/' },
    { label: 'KYK Water Science', href: 'https://www.kykindia.com/kyk-water-science/' },
  ] },
  { label: 'About KYK', href: 'https://www.kykindia.com/about-us/', items: [
    { label: 'About Us', href: 'https://www.kykindia.com/about-us/' },
    { label: 'CEO', href: 'https://www.kykindia.com/ceo/' },
    { label: 'Value', href: 'https://www.kykindia.com/core-value-vision/' },
    { label: 'Company', href: 'https://www.kykindia.com/company/' },
    { label: 'Factory', href: 'https://www.kykindia.com/factory/' },
    { label: 'Service', href: 'https://www.kykindia.com/service/' },
    { label: 'Customer Testimonial', href: 'https://www.kykindia.com/testimonial/' },
  ] },
  { label: 'More', href: '#', items: [
    { label: 'Certifications', href: 'https://www.kykindia.com/certifications/' },
    { label: 'Blogs', href: 'https://www.kykindia.com/kyk-india-blogs/' },
    { label: 'Media', href: 'https://www.kykindia.com/category/media/' },
    { label: 'Broadcasting', href: 'https://www.kykindia.com/category/broadcasting/' },
    { label: 'Distributor Enquiry', href: 'https://www.kykindia.com/distributor-enquiry/' },
    { label: 'Contact Us', href: 'https://www.kykindia.com/contact-us/' },
  ] },
];

function ProductGallery({ index }: { index: number }) {
  const region = useRef<HTMLElement>(null);
  const category = catalog[index];
  const models = category?.products ?? allModels;
  useEffect(() => {
    const root = region.current!;
    const wrapper = root.querySelector('.swiper-wrapper')!;
    wrapper.innerHTML = models.map(model => createProductCard(model, true)).join('');
    wrapper.querySelectorAll<HTMLElement>('[data-photo]').forEach((host, i) => showPhoto(host, models[i]));
    const Swiper = (window as Window & { Swiper?: new (el: Element, options: object) => { destroy(): void } }).Swiper;
    if (!Swiper || models.length < 2) return;
    const slider = new Swiper(root.querySelector('.swiper')!, {
      slidesPerView: 'auto',
      spaceBetween: parseFloat(getComputedStyle(root).paddingLeft),
      grabCursor: true,
      pagination: { el: root.querySelector('.swiper-pagination'), type: 'progressbar' },
      navigation: { prevEl: root.querySelector('.prev'), nextEl: root.querySelector('.next') },
    });
    return () => slider.destroy();
  }, [models]);
  return (
    <section className="catalog-gallery" ref={region} aria-label="Product showcase">
      <div className="catalog-heading">
        <h2 className="section-title section-title--md">{category?.name ?? 'All Products'}</h2>
        {models.length > 1 && <>
          <button className="carousel-btn prev" aria-label="Previous model"></button>
          <button className="carousel-btn next" aria-label="Next model"></button>
        </>}
      </div>
      <div className="swiper">
        <div className="swiper-wrapper" />
        {models.length > 1 && <div className="swiper-pagination" />}
      </div>
    </section>
  );
}

function searchIndex() {
  const sections = Array.from(document.querySelectorAll('main section[id]'), section => ({
    label: section.querySelector('h1,h2')?.textContent?.replace(/\s+/g, ' ').trim()
      || section.getAttribute('aria-label') || section.id.replaceAll('-', ' '),
    href: '#' + section.id,
    group: 'On this page',
    keywords: section.id + ' ' + section.textContent,
  }));
  const pages = NAV_ITEMS.flatMap(item => (item.items ?? []).map(link => ({
    ...link, group: item.label, keywords: item.label,
  })));
  const models = catalog.flatMap(category => category.products.map(model => ({
    label: model.name, href: model.url || category.url,
    group: 'Product', keywords: category.name + ' ' + model.id,
  })));
  return [...sections, ...models, ...pages];
}

function HeaderSearch() {
  const [entries] = useState(searchIndex);
  const [query, setQuery] = useState('');
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = terms.length ? entries.flatMap(entry => {
    const title = entry.label.toLowerCase() + (entry.href.startsWith("#") ? " " + entry.href.slice(1) : "");
    const text = title + ' ' + entry.keywords.toLowerCase();
    if (!terms.every(term => text.includes(term))) return [];
    return [{ ...entry, score: terms.filter(term => title.includes(term)).length + (entry.href.startsWith("#") ? 0.5 : 0) }];
  }).sort((a, b) => b.score - a.score) : entries.filter(entry =>
    ['#hydrogen', '#alkaline-water-stage', '#technology', '#research'].includes(entry.href));

  return (
    <aside className="kyk-search">
      <form role="search" onSubmit={event => {
        event.preventDefault();
        event.currentTarget.querySelector('a')?.click();
      }}>
        <label>
          <i className="ph ph-magnifying-glass" aria-hidden="true" />
          <input type="search" aria-label="Search KYK" placeholder="Search products and topics"
            value={query} onChange={event => setQuery(event.target.value)} />
        </label>
        <div className="catalog-types">
          <h2 className="eyebrow" role="status">
            {terms.length ? results.length + (results.length === 1 ? ' result' : ' results') : 'Suggested topics'}
          </h2>
          {!results.length && <p>No matches. Try “hydrogen” or a model number.</p>}
          {results.map(result => (
            <a key={result.href + result.label} href={result.href}>
              <span>{result.label}</span><small>{result.group}</small>
            </a>
          ))}
        </div>
      </form>
    </aside>
  );
}

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [activePanel, setActivePanel] = useState<'menu' | 'search' | null>(null);
  const searching = activePanel === 'search';
  const menuOpen = activePanel === 'menu';
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
        setActivePanel(null);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  useEffect(() => {
    const closeMenus = () => {
      setActivePanel(null);
      setMobileExpanded(null);
      setOpenMenu(null);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenus();
    };

    document.addEventListener('keydown', onKey);
    return () => {

      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const dialog = useRef<HTMLDialogElement>(null);
  const [category, setCategory] = useState(-1);
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const media = window.matchMedia('(min-width: 1024px)');
    const sync = () => setDesktop(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const panel = dialog.current!;
    if (activePanel) {
      if (!panel.open) panel.show();
      panel.querySelector('input')?.focus();
      panel.scrollTop = 0;
      panel.querySelector('aside')!.scrollTop = 0;
    } else panel.close();
  }, [activePanel]);

  return (
    <header
      ref={headerRef}
      id="site-header"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setActivePanel(null);
      }}
      className={`kyk-header${scrolled ? ' is-scrolled' : ''}`}
    >
      <div className="kyk-header__inner">
          <button
            type="button"
            className="kyk-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-controls="kyk-menu"
            aria-expanded={menuOpen}
            onClick={() => { setOpenMenu(null); setMobileExpanded(null); setCategory(-1); setActivePanel(menuOpen ? null : 'menu'); }}
          >
            <i className={menuOpen ? 'ph ph-x' : 'ph ph-list'} aria-hidden="true" />
          </button>
        <a href="#home" onClick={() => setActivePanel(null)} className="kyk-header__brand" aria-label="KYK India Home">
          <img
            src={`${import.meta.env.BASE_URL}assets/kyk-logo-white.png`}
            alt="KYK India"
            className="kyk-header__logo"
            width={132}
            height={44}
          />
        </a>

        <nav className="kyk-header__nav" aria-label="Primary navigation"
          onMouseLeave={() => setOpenMenu(null)}
          onBlur={event => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpenMenu(null);
          }}>
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.items?.length);
            const isOpen = openMenu === item.label;
            return (
              <div
                key={item.label}
                className={`kyk-nav-item${hasChildren ? ' has-dropdown' : ''}${isOpen ? ' is-open' : ''}`}
                onMouseEnter={() => {
                  if (!activePanel && window.matchMedia('(hover: hover)').matches) {
                    setOpenMenu(hasChildren ? item.label : null);
                  }
                }}
              >
                {hasChildren ? (
                  <button
                    type="button"
                    className="kyk-nav-link"
                    aria-expanded={isOpen}
                    onClick={event => { setActivePanel(null); setOpenMenu(isOpen && !event.detail ? null : item.label); }}
                  >
                    <span>{item.label}</span>
                    <i className="ph ph-caret-down kyk-nav-caret" aria-hidden="true" />
                  </button>
                ) : (
                  <a href={item.href} className="kyk-nav-link" onClick={() => setActivePanel(null)}>
                    <span>{item.label}</span>
                  </a>
                )}

                {hasChildren && item.items && (
                  <div className="kyk-dropdown" role="menu">
                    <ul className="kyk-dropdown__list">
                      {item.items.map((sub) => (
                        <li key={sub.href} role="none">
                          <a href={sub.href} role="menuitem" className="kyk-dropdown__link">
                            <span>{sub.label}</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="kyk-header__actions">
          <div className="kyk-header__icons" aria-label="Quick actions">
            <button type="button" className="kyk-icon-btn" aria-label={searching ? 'Close search' : 'Search'}
              aria-controls="kyk-menu" aria-expanded={searching}
              onClick={() => { setOpenMenu(null); setActivePanel(searching ? null : 'search'); }}>
              <i className={searching ? 'ph ph-x' : 'ph ph-magnifying-glass'} aria-hidden="true" />
            </button>
          </div>
          <a
            href="https://www.kykindia.com/distributor-enquiry/"
            target="_blank"
            rel="noopener noreferrer"
            className="kyk-dealer-btn"
            aria-label="Become a Dealer"
            title="Become a Dealer"
            onClick={() => setActivePanel(null)}
          >
            <i className="ph ph-handshake" aria-hidden="true" />
            <span className="kyk-dealer-btn__label">Become a Dealer</span>
          </a>
          <button
            type="button"
            className="kyk-demo-btn"
            aria-label="Book a Free Demo"
            title="Book a Free Demo"
            onClick={() => setActivePanel(null)}
            data-open-modal="demo-modal"
          >
            <i className="ph ph-calendar-check" aria-hidden="true" />
            <span className="kyk-demo-btn__label">Free Demo</span>
          </button>
        </div>
      </div>

      <dialog id="kyk-menu" ref={dialog} aria-label={searching ? 'Search KYK India' : 'Explore KYK India'}
        onCancel={() => setActivePanel(null)}
        onClick={event => { if (event.target === event.currentTarget || (event.target as Element).closest('a, [data-view-product]')) setActivePanel(null); }}>
        {searching ? <HeaderSearch /> : <>
        <aside>
        {desktop && (
          <nav className="catalog-types" aria-label="Product categories">
            <h2 className="eyebrow">Product categories</h2>
            {['All Products', ...catalog.map(c => c.name)].map((name, i) => (
              <button key={name} aria-pressed={category === i - 1} onClick={() => setCategory(i - 1)}>
                {name}
                {category === i - 1 && <i className="ph ph-arrow-right" aria-hidden="true" />}
              </button>
            ))}
          </nav>
        )}
        <nav className="kyk-mobile-nav" aria-label="Site navigation">
          {NAV_ITEMS.filter(item => !desktop || item.label !== 'Products').map((item) => {
            const hasChildren = Boolean(item.items?.length);
            const expanded = mobileExpanded === item.label;
            return (
              <div key={item.label} className="kyk-mobile-item">
                {hasChildren ? (
                  <>
                    <button
                      type="button"
                      className="kyk-mobile-link"
                      aria-expanded={expanded}
                      onClick={() => setMobileExpanded(expanded ? null : item.label)}
                    >
                      <span>{item.label}</span>
                      <i className={`ph ph-caret-down${expanded ? ' is-rotated' : ''}`} aria-hidden="true" />
                    </button>
                    {expanded && item.label === 'Products' && (
                      <div className="catalog-types">
                          <a href="#products">All Products</a>
                          {catalog.map(c => c.products.length ? (
                            <details key={c.id} name="product-category">
                              <summary>{c.name}</summary>
                              <a href={c.url}>View category</a>
                              {c.products.map(m => <a key={m.id} href={m.url || c.url}>{m.name}<strong>{modelPrice(m)}</strong></a>)}
                            </details>
                          ) : <a key={c.id} href={c.url}>{c.name}</a>)}
                      </div>
                    )}
                    {expanded && item.label !== 'Products' && item.items && (
                      <ul className="kyk-mobile-sub">
                        {item.items.map((sub) => (
                          <li key={sub.href}>
                            <a href={sub.href} onClick={() => setActivePanel(null)}>
                              <span>{sub.label}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <a href={item.href} className="kyk-mobile-link" onClick={() => setActivePanel(null)}>
                    <span>{item.label}</span>
                  </a>
                )}
              </div>
            );
          })}
        </nav>

        </aside>
        {menuOpen && desktop && <ProductGallery key={category} index={category} />}
        <footer className="kyk-mobile-actions">
          <a href={'tel:' + contact.phone.replace(/-/g, '')}><i className="ph ph-phone" aria-hidden="true" /> {contact.phone}</a>
          <a href={'mailto:' + contact.email}><i className="ph ph-envelope-simple" aria-hidden="true" /> {contact.email}</a>
          <div className="kyk-social">
          <a href="https://www.facebook.com/AlkalineKYKIndia/" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><i className="ri-facebook-fill" aria-hidden="true"></i></a>
          <a href="https://www.instagram.com/kykindia/" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><i className="ri-instagram-fill" aria-hidden="true"></i></a>
          <a href="https://www.linkedin.com/company/kykindia/" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><i className="ri-linkedin-fill" aria-hidden="true"></i></a>
          </div>
        </footer>
        </>}
      </dialog>
    </header>
  );
}
