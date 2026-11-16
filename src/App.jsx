import { useEffect, useState } from 'react';
import { startMotion } from './lib/motion.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import Services from './components/Services.jsx';
import Contact from './components/Contact.jsx';
import Cta from './components/Cta.jsx';
import Footer from './components/Footer.jsx';
import QuoteDialog from './components/QuoteDialog.jsx';
import Cursor from './components/Cursor.jsx';
import { ToTop, WhatsAppFloat } from './components/FloatingButtons.jsx';

export default function App() {
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => startMotion(), []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Projects />
        <Services />
        <Contact />
        <Cta onRequestQuote={() => setQuoteOpen(true)} />
      </main>
      <Footer />
      <QuoteDialog open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      <WhatsAppFloat />
      <ToTop />
      <Cursor />
    </>
  );
}
