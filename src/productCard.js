import { cardSpecs, formatPrice, localPhoto } from './catalog';

function phScale(value) {
  const bounds = value.split(/[-–]/).map(Number);
  const [low, high] = bounds;
  if (bounds.length !== 2 || !(0 <= low && low < high && high <= 14)) return value;

  return `<button type="button" data-ph-scale aria-label="pH range ${low} to ${high}"
    style="--start:${low / 14 * 100}%; --end:${high / 14 * 100}%">
    <span role="tooltip">${low}–${high}</span>
  </button>`;
}

export const createProductCard = (product, compact = false) => {
    const specs = cardSpecs(product);
    const variants = product.price.variants;
    const installation = product.specifications.installation ||
      product.features.find(feature => /under-sink|counter-top/i.test(feature));
    const features = product.features.slice(0, 3);
    const details = product.url ? `<a href="${product.url}" class="carousel-btn" data-view-product="${product.id}" aria-label="View details for ${product.name}"><i class="ph ph-arrow-up-right" aria-hidden="true"></i></a>` : "";
    return `
      <div class="swiper-slide">
        <article class="product-card" data-product-id="${product.id}" data-category="${product.category_id}">
          <div class="product-card__visual">
            ${product.url
              ? `<a href="${product.url}" aria-label="View ${product.name}" data-photo></a>`
              : '<span data-photo></span>'}
            ${installation ? `<small>${installation}</small>` : ''}
              ${!compact && variants.length > 1 ? `<div role="group" aria-label="Variants for ${product.name}">
                ${variants.map(v => `<button type="button" aria-pressed="false"
                  aria-label="${v.variant}, ${formatPrice(v.mrp_inr)}" data-variant="${v.variant}">
                  <img src="${localPhoto(product)}" width="36" height="36" alt="" />
                  <span role="tooltip">${v.variant} · ${formatPrice(v.mrp_inr)}</span>
                </button>`).join('')}
              </div>` : ''}
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${product.name}</h3>
            ${!compact && features.length && product.images.main ? `<p>${features.filter(f => f !== installation).join(' · ')}</p>` : ''}
            ${!compact && specs.length ? `<dl>${specs.map(([label, value]) => `<div><dt>${label}</dt><dd>${label === 'pH range' ? phScale(value) : value}</dd></div>`).join('')}</dl>` : ''}
            <div class="product-card__desc">
              <div class="product-card__price">
                <span class="product-card__price-label">${product.price.variants.some(v => v.mrp_inr !== product.price.starting_mrp) ? 'Starting from' : 'MRP'}</span>
                <strong aria-live="polite">${formatPrice(product.price.starting_mrp)}</strong>
              </div>
              <div class="product-card__icon-actions">
                <button type="button" class="carousel-btn" data-book-model="${product.name}" aria-label="Book a demo for ${product.name}" title="Book a demo"><i class="ph ph-phone" aria-hidden="true"></i></button>
                ${details}
              </div>
            </div>
          </div>
        </article>
      </div>`;
  };

