import "./controller.js";
import { createRoot } from 'react-dom/client';
import Header from './components/Header';
import HydrogenAirSection from './components/HydrogenAirSection';
import ChatNowButton from './components/ChatNowButton';
import TechShowcase from './components/TechShowcase';
import HeritageJourney from './components/HeritageJourney';
import { HydrogenSection } from './components/HydrogenSection';
import AlkalineWaterStage from './components/AlkalineWaterStage';
import EsteemedClients from './components/EsteemedClients';
import { initIonizerGuideWipe, initPillarsParallax, initFooterParallax } from './ionizerGuide';
import { initStoryFlow } from './storyFlow';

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

const hydrogenSectionMount = document.getElementById('hydrogen-section-root');
if (hydrogenSectionMount) {
  createRoot(hydrogenSectionMount).render(<HydrogenSection />);
}

const alkalineStageMount = document.getElementById('alkaline-water-stage-root');
if (alkalineStageMount) {
  createRoot(alkalineStageMount).render(<AlkalineWaterStage />);
}

const esteemedClientsMount = document.getElementById('esteemed-clients-root');
if (esteemedClientsMount) {
  createRoot(esteemedClientsMount).render(<EsteemedClients />);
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

initIonizerGuideWipe();
initPillarsParallax();
initFooterParallax();
requestAnimationFrame(() => initStoryFlow());
