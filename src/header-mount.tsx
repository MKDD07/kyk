import "./controller.js";
import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import HydrogenAirSection from './components/HydrogenAirSection';
import ChatNowButton from './components/ChatNowButton';
import TechShowcase from './components/TechShowcase';
import HeritageJourney from './components/HeritageJourney';

const mount = document.getElementById('header-root');
if (mount) {
  createRoot(mount).render(<Header />);
}

const heritageMount = document.getElementById('heritage-root');
if (heritageMount) {
  createRoot(heritageMount).render(<HeritageJourney />);
}

const techMount = document.getElementById('technology-root');
if (techMount) {
  createRoot(techMount).render(<TechShowcase />);
}

const hydrogenAirMount = document.getElementById('hydrogen-air-root');
if (hydrogenAirMount) {
  createRoot(hydrogenAirMount).render(<HydrogenAirSection />);
}

let chatMount = document.getElementById('chat-now-root');
if (!chatMount) {
  chatMount = document.createElement('div');
  chatMount.id = 'chat-now-root';
  document.body.appendChild(chatMount);
}
createRoot(chatMount).render(<ChatNowButton />);
