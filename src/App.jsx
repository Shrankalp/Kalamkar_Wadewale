import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import StoryGallery from './components/StoryGallery';
import HoursAndLocation from './components/HoursAndLocation';
import Footer from './components/Footer';
import { SITE_COPY } from './data/siteContent';

export default function App() {
  const [lang, setLang] = useState('mr');
  const copy = SITE_COPY[lang];

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'mr' ? 'en' : 'mr'));
  };

  return (
    <>
      <Navbar copy={copy} lang={lang} onToggleLang={handleToggleLang} />
      <main>
        <Hero copy={copy} />
        <MenuSection copy={copy} lang={lang} />
        <StoryGallery copy={copy} />
        <HoursAndLocation copy={copy} />
      </main>
      <Footer copy={copy} />
    </>
  );
}
