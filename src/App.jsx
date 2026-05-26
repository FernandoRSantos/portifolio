import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import MagicCursor from './components/MagicCursor';
import SortingHatIntro from './components/SortingHatIntro';
import AboutMe from './components/AboutMe';
import SkillsGreenhouse from './components/SkillsGreenhouse';
import Projects from './components/Projects';
import ContactOwl from './components/ContactOwl';
import { Sparkles, Heart, Compass } from 'lucide-react';

function App() {
  const [introCompleted, setIntroCompleted] = useState(false);
  const [activeSpell, setActiveSpell] = useState('none');
  const [housePoints, setHousePoints] = useState(150);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  // Check if user already skipped or did sorting hat in this session
  useEffect(() => {
    const isSorted = sessionStorage.getItem('hufflepuff_sorted');
    if (isSorted === 'true') {
      setIntroCompleted(true);
    }
  }, []);

  const handleIntroComplete = () => {
    sessionStorage.setItem('hufflepuff_sorted', 'true');
    setIntroCompleted(true);
    // Grant points to Hufflepuff for completing sorting!
    setHousePoints(prev => prev + 50);
  };

  const handleCastSpellPoints = () => {
    setHousePoints(prev => prev + 10);
  };

  // Listen to spell changes to grant points
  const handleSpellChange = (spell) => {
    setActiveSpell(spell);
    if (spell !== 'none') {
      handleCastSpellPoints();
    }
  };

  // Intersection Observer for scroll animations (reveal class)
  useEffect(() => {
    if (!introCompleted) return;

    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.15 }
    );

    reveals.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [introCompleted]);

  if (!introCompleted) {
    return <SortingHatIntro onComplete={handleIntroComplete} />;
  }

  return (
    <div style={styles.appWrapper}>
      {/* Canvas magical cursor particles */}
      <MagicCursor activeSpell={activeSpell} />

      {/* Floating Header */}
      <Navbar activeSpell={activeSpell} onSpellChange={handleSpellChange} />

      {/* Hero Section: Hufflepuff Common Room */}
      <header style={styles.hero}>
        <div style={styles.heroGlow} />
        <div style={styles.heroContent}>
          <div className="float-animation" style={styles.crestContainer}>
            <svg viewBox="0 0 100 120" style={styles.miniCrest}>
              <path d="M10 20 C10 10, 90 10, 90 20 C90 70, 50 110, 50 110 C50 110, 10 70, 10 20 Z" fill="#f3c23c" stroke="#1c1a17" strokeWidth="3" />
              <path d="M10 40 L60 102 C57 105, 53 108, 50 110 L10 65 Z" fill="#1c1a17" />
              <path d="M35 15 L90 78 L90 60 L48 13 Z" fill="#1c1a17" />
              <path d="M35 75 Q40 60 50 60 Q65 60 62 70 Q60 85 50 82 Q42 80 35 75 Z" fill="#f5f4f0" />
              <path d="M50 60 Q55 50 65 52 Q63 58 58 60 Z" fill="#1c1a17" />
              <path d="M58 55 Q62 55 64 56" stroke="#f5f4f0" strokeWidth="2" fill="none" />
            </svg>
          </div>

          <span style={styles.preTitle}>SALA COMUM DA LUFA-LUFA</span>
          <h1 style={styles.mainTitle}>
            Fernando Ribeiro <br />
            <span className="glow-text">dos Santos</span>
          </h1>
          <p style={styles.heroSubtitle}>
            Desenvolvedor Frontend & Acadêmico de Análise e Desenvolvimento de Sistemas (ADS).
            Utilizando lealdade, persistência e código limpo para construir encantamentos digitais responsivos.
          </p>

          {/* Interactive House Points Counter */}
          <div style={styles.pointsBadge} onClick={() => setShowEasterEgg(true)}>
            <Sparkles size={16} color="#f3c23c" />
            <span>Pontos da Casa Lufa-Lufa: <strong>{housePoints}</strong> XP</span>
          </div>

          {showEasterEgg && (
            <div style={styles.easterEggPopup}>
              <p>✨ <em>"A taça da casa está garantida! Cada linha de código depurada soma pontos para a Lufa-Lufa."</em></p>
              <button onClick={() => setShowEasterEgg(false)} style={styles.easterEggClose}>Fechar Feitiço</button>
            </div>
          )}

          <div style={styles.heroActions}>
            <a href="#projetos" className="magic-btn">
              Ver Grimório de Projetos 📜
            </a>
            <a href="#contato" className="magic-btn-outline">
              Enviar Coruja 🦉
            </a>
          </div>
        </div>

        {/* Cozy Common Room Details (Herbology hanging leaves & warm lights) */}
        <div style={styles.cozyLights}>
          <div className="photo-glow" style={{ ...styles.lightOrb, top: '20%', left: '10%' }} />
          <div className="photo-glow" style={{ ...styles.lightOrb, top: '40%', right: '12%', animationDelay: '1.5s' }} />
        </div>
      </header>

      {/* Main Content Sections */}
      <main>
        <div className="reveal">
          <AboutMe />
        </div>

        <div className="magical-divider">
          <Compass size={24} />
        </div>

        <div className="reveal">
          <SkillsGreenhouse />
        </div>

        <div className="magical-divider">
          <Sparkles size={24} />
        </div>

        <div className="reveal">
          <Projects />
        </div>

        <div className="magical-divider">
          <Compass size={24} />
        </div>

        <div className="reveal">
          <ContactOwl />
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <div style={styles.footerContent}>
          <p style={styles.footerTitle}>Fernando Ribeiro dos Santos</p>
          <p style={styles.footerCredits}>
            Desenvolvido com Magia, React & CSS customizado. Orgulhosamente da Lufa-Lufa 🦡
          </p>
          <div style={styles.footerCreditsSub}>
            "Dedicação, Paciência e Lealdade no Código."
          </div>
          <div style={styles.footerHeart}>
            Feito com <Heart size={14} fill="#8b1e15" color="#8b1e15" style={{ margin: '0 4px', display: 'inline' }} /> por um aluno de ADS.
          </div>
        </div>
      </footer>
    </div>
  );
}

const styles = {
  appWrapper: {
    backgroundColor: '#0e0d0c',
    minHeight: '100vh',
    overflowX: 'hidden',
  },
  hero: {
    position: 'relative',
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    padding: '120px 24px 80px 24px',
    background: 'radial-gradient(circle at center, #1c150e 0%, #0e0d0c 100%)',
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    width: '500px',
    height: '500px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(243, 194, 60, 0.08) 0%, transparent 70%)',
    top: '20%',
    left: '50%',
    transform: 'translateX(-50%)',
    pointerEvents: 'none',
  },
  heroContent: {
    maxWidth: '800px',
    zIndex: 10,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px',
  },
  crestContainer: {
    width: '75px',
    height: '90px',
    filter: 'drop-shadow(0 8px 16px rgba(243, 194, 60, 0.25))',
    marginBottom: '10px',
  },
  miniCrest: {
    width: '100%',
    height: '100%',
  },
  preTitle: {
    fontFamily: 'Cinzel',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    color: '#aba296',
    letterSpacing: '0.2em',
  },
  mainTitle: {
    fontFamily: 'Cinzel Decorative',
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#f5f4f0',
    lineHeight: '1.2',
    '@media (max-width: 600px)': {
      fontSize: '2.2rem',
    },
  },
  heroSubtitle: {
    fontFamily: 'Lora',
    fontSize: '1.1rem',
    lineHeight: '1.6',
    color: '#aba296',
    maxWidth: '650px',
    margin: '0 auto',
  },
  pointsBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: 'rgba(243, 194, 60, 0.08)',
    border: '1px solid rgba(243, 194, 60, 0.25)',
    padding: '8px 20px',
    borderRadius: '30px',
    fontFamily: 'Cinzel',
    fontSize: '0.85rem',
    color: '#f5f4f0',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    userSelect: 'none',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    ':hover': {
      backgroundColor: 'rgba(243, 194, 60, 0.15)',
      boxShadow: '0 0 15px rgba(243, 194, 60, 0.3)',
      transform: 'translateY(-2px)',
    }
  },
  easterEggPopup: {
    position: 'absolute',
    top: '70%',
    backgroundColor: '#1a1815',
    border: '1px solid #f3c23c',
    borderRadius: '12px',
    padding: '16px',
    maxWidth: '300px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
    zIndex: 99,
    fontSize: '0.85rem',
    fontFamily: 'Lora',
    color: '#aba296',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    animation: 'magicFloat 4s ease-in-out infinite',
  },
  easterEggClose: {
    background: 'transparent',
    border: 'none',
    color: '#f3c23c',
    fontFamily: 'Cinzel',
    fontWeight: 'bold',
    fontSize: '0.75rem',
    cursor: 'pointer',
    outline: 'none',
    textTransform: 'uppercase',
  },
  heroActions: {
    display: 'flex',
    gap: '20px',
    marginTop: '10px',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  cozyLights: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    pointerEvents: 'none',
    zIndex: 1,
  },
  lightOrb: {
    position: 'absolute',
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    backgroundColor: '#f3c23c',
    boxShadow: '0 0 20px 8px rgba(243, 194, 60, 0.5)',
  },
  footer: {
    padding: '60px 24px',
    background: '#0a0908',
    borderTop: '1px solid rgba(243, 194, 60, 0.1)',
    textAlign: 'center',
    position: 'relative',
    zIndex: 2,
  },
  footerContent: {
    maxWidth: '600px',
    margin: '0 auto',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  footerTitle: {
    fontFamily: 'Cinzel',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: '#f5f4f0',
    letterSpacing: '0.05em',
  },
  footerCredits: {
    fontSize: '0.85rem',
    color: '#aba296',
    fontFamily: 'Plus Jakarta Sans',
  },
  footerCreditsSub: {
    fontSize: '0.75rem',
    color: '#6d6255',
    fontStyle: 'italic',
    fontFamily: 'Lora',
  },
  footerHeart: {
    fontSize: '0.75rem',
    color: '#6d6255',
    marginTop: '10px',
    fontFamily: 'Plus Jakarta Sans',
  }
};

export default App;
