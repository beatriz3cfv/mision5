import { useState, useEffect } from 'react';
import Cabecera from './components/Cabecera.jsx';
import Hero from './components/Hero.jsx';
import Contenido from './components/Contenido.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const [oscuro, setOscuro] = useState(false);

  useEffect(() => {
    if (oscuro) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [oscuro]);

  return (
    <div className="min-h-screen bg-canvas text-ink dark:bg-canvas-dark dark:text-ink-dark">
      <Cabecera oscuro={oscuro} onCambiarTema={() => setOscuro(!oscuro)} />
      <Hero />
      <Contenido />
      <Footer />
    </div>
  );
}

export default App;