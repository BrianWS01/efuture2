import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Segments from './components/Segments';
import WhyChooseUs from './components/WhyChooseUs';
import Experience from './components/Experience';
import WorkProcess from './components/WorkProcess';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

// Dedicated Sub-Pages
import EnergiaSolarPage from './components/pages/EnergiaSolarPage';
import BessPage from './components/pages/BessPage';
import MobilidadeEletricaPage from './components/pages/MobilidadeEletricaPage';
import CarregadoresEVPage from './components/pages/CarregadoresEVPage';
import EngenhariaEInstalacoesPage from './components/pages/EngenhariaEInstalacoesPage';
import MercadoLivrePage from './components/pages/MercadoLivrePage';
import AtendimentoNacionalPage from './components/pages/AtendimentoNacionalPage';
import MateriaisEletricosPage from './components/pages/MateriaisEletricosPage';

import WhatsAppButton from './components/WhatsAppButton';
import TechBackground from './components/TechBackground';
import { ThemeProvider, useTheme } from './context/ThemeContext';

function AppContent() {
  const { theme } = useTheme();
  const [currentPage, setCurrentPage] = useState<string>('home');

  const handleNavigatePage = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleContactClick = () => {
    setCurrentPage('home');
    setTimeout(() => {
      const contactElem = document.getElementById('contato');
      if (contactElem) {
        contactElem.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const isDark = theme === 'dark';

  return (
    <div
      className={`min-h-screen flex flex-col relative selection:bg-emerald-400 selection:text-slate-950 transition-colors duration-300 ${
        isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-100/90 text-slate-900'
      }`}
    >
      {/* Animated Energizing Circuit Grid Background */}
      <TechBackground currentPage={currentPage} />

      <Header currentPage={currentPage} onNavigatePage={handleNavigatePage} />

      <main className="flex-grow relative z-10">
        {currentPage === 'home' && (
          <>
            <Hero />
            <Solutions onNavigatePage={handleNavigatePage} />
            <Segments />
            <WhyChooseUs />
            <Experience />
            <WorkProcess />
            <ContactForm />
          </>
        )}

        {currentPage === 'energia-solar' && (
          <EnergiaSolarPage
            onBack={() => handleNavigatePage('home')}
            onContactClick={handleContactClick}
          />
        )}

        {currentPage === 'engenharia-instalacoes' && (
          <EngenhariaEInstalacoesPage
            onBack={() => handleNavigatePage('home')}
            onContactClick={handleContactClick}
          />
        )}

        {currentPage === 'materiais-eletricos' && (
          <MateriaisEletricosPage
            onBack={() => handleNavigatePage('home')}
            onContactClick={handleContactClick}
          />
        )}

        {currentPage === 'bess' && (
          <BessPage
            onBack={() => handleNavigatePage('home')}
            onContactClick={handleContactClick}
          />
        )}

        {currentPage === 'mobilidade-eletrica' && (
          <MobilidadeEletricaPage
            onBack={() => handleNavigatePage('home')}
            onContactClick={handleContactClick}
            onNavigatePage={handleNavigatePage}
          />
        )}

        {currentPage === 'carregadores-ev' && (
          <CarregadoresEVPage
            onBack={() => handleNavigatePage('home')}
            onContactClick={handleContactClick}
          />
        )}

        {currentPage === 'mercado-livre' && (
          <MercadoLivrePage
            onBack={() => handleNavigatePage('home')}
            onContactClick={handleContactClick}
          />
        )}

        {currentPage === 'atendimento-nacional' && (
          <AtendimentoNacionalPage
            onBack={() => handleNavigatePage('home')}
            onContactClick={handleContactClick}
          />
        )}
      </main>

      <WhatsAppButton />
      <Footer onNavigatePage={handleNavigatePage} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
