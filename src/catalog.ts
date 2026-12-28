import '@aejkatappaja/phantom-ui';
import data from './data/kyk_products.json';

export const { categories: catalog, contact, price_list: priceList } = data;
export const allModels = catalog.flatMap(c => c.products as Model[]);
export type Model = (typeof catalog)[number]['products'][number];
const rupees = new Intl.NumberFormat('en-IN', {
  currency: 'INR', style: 'currency', maximumFractionDigits: 0,
});
export const formatPrice = (value: number | string) =>
  typeof value === 'number' ? rupees.format(value) : value;

export function modelPrice(model: Model) {
  const { starting_mrp, variants } = model.price;
  const varies = variants.some(v => v.mrp_inr !== starting_mrp);
  return (varies ? 'From ' : '') + formatPrice(starting_mrp);
}

export function localPhoto(model: Model) {
  const main = model.images.main;
  return main && `${import.meta.env.BASE_URL}assets/catalog/${model.id}.${main.split('.').pop()}`;
}

// Shared by the React menu and the page carousels.
export function showPhoto(host: HTMLElement, model: Model) {
  if (host.dataset.model === model.id) return;
  host.dataset.model = model.id;
  const { main, gallery } = model.images;
  const local = localPhoto(model);
  const sources = [...new Set([local, main, ...gallery])].filter(Boolean);
  const image = new Image();
  image.alt = '';
  image.referrerPolicy = 'no-referrer';
  const skeleton = document.createElement('phantom-ui');
  skeleton.setAttribute('loading', '');
  skeleton.setAttribute('reveal', matchMedia('(prefers-reduced-motion: reduce)').matches ? '0' : '0.24');
  skeleton.append(image);
  host.replaceChildren(skeleton);
  let timer: number;
  const finish = (success: boolean) => {
    clearTimeout(timer);
    image.onload = image.onerror = null;
    skeleton.removeAttribute('loading');
    if (!success) {
      const label = document.createElement('strong');
      label.textContent = model.features.slice(0, 2).join(' · ') || model.name;
      host.replaceChildren(label);
    }
  };
  function next() {
    const url = sources.shift();
    if (!url) return finish(false);
    image.src = url;
  }
  image.onload = () => finish(true);
  image.onerror = next;
  timer = window.setTimeout(() => finish(false), 10000);
  next();
}

export function cardSpecs(model: Model) {
  const values: Record<string, unknown> = model.specifications;
  return Object.entries({
    'pH range': values.ph_range,
    'Filter capacity': values.filters,
    'Hydrogen (ppb)': values.hydrogen_ppb,
    'Flow rate': values.flow_rate,
    Output: values.output,
    Capacity: values.capacity,
    Weight: values.weight,
    Dimensions: values.dimensions || values.size,
  }).filter((entry): entry is [string, string] => typeof entry[1] === 'string').slice(0, 2);
}
