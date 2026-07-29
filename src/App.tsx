import Header from './components/Header';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Segments from './components/Segments';
import WhyChooseUs from './components/WhyChooseUs';
import Experience from './components/Experience';
import WorkProcess from './components/WorkProcess';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col relative selection:bg-emerald-400 selection:text-slate-950">
      <Header />
      <main className="flex-grow relative z-10">
        <Hero />
        <Solutions />
        <Segments />
        <WhyChooseUs />
        <Experience />
        <WorkProcess />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
