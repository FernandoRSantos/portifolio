import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

const SortingHatIntro = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [sorted, setSorted] = useState(false);
  const [sortingProgress, setSortingProgress] = useState(0);

  const dialogue = [
    "Hum... Vejamos... Que mente curiosa temos aqui...",
    "2,5 anos de dedicação obstinada ao desenvolvimento Frontend e à Análise e Desenvolvimento de Sistemas...",
    "Vejo muita persistência, atenção redobrada aos detalhes e um desejo genuíno de ajudar os outros com tecnologia...",
    "Sim, você não tem medo do trabalho árduo para decifrar bugs complexos!",
    "Seus laços são fortes, e sua paciência é digna dos grandes fundadores de Hogwarts...",
    "Não há dúvidas! O seu lugar é na..."
  ];

  // Typewriter effect
  useEffect(() => {
    if (step >= dialogue.length) return;

    setIsTyping(true);
    let index = 0;
    setDisplayText('');
    
    const interval = setInterval(() => {
      const char = dialogue[step][index];
      setDisplayText((prev) => prev + char);
      index++;
      if (index >= dialogue[step].length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 35);

    return () => clearInterval(interval);
  }, [step]);

  const handleNext = () => {
    if (isTyping) return;
    if (step < dialogue.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      // Trigger sorting hat ceremony
      setStep((prev) => prev + 1);
      startSorting();
    }
  };

  const startSorting = () => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 5;
      setSortingProgress(progress);
      if (progress >= 100) {
        clearInterval(interval);
        setSorted(true);
      }
    }, 150);
  };

  return (
    <div style={styles.container}>
      {/* Skip button */}
      <button onClick={onComplete} style={styles.skipBtn}>
        Pular Magia ⚡
      </button>

      <AnimatePresence mode="wait">
        {step < dialogue.length ? (
          // Dialogue Phase
          <motion.div
            key="dialogue-box"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            style={styles.contentCard}
          >
            <div style={styles.hatWrapper}>
              <motion.svg
                viewBox="0 0 100 100"
                style={styles.hatSvg}
                animate={isTyping ? {
                  rotate: [0, -2, 2, -2, 2, 0],
                  y: [0, -2, 0, -2, 0]
                } : {}}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              >
                {/* Custom SVG Drawing of a Witch/Sorting Hat */}
                <path d="M50 10 C40 25, 38 35, 30 45 C25 52, 28 58, 33 60 C38 62, 45 52, 50 48 C55 52, 62 62, 67 60 C72 58, 75 52, 70 45 C62 35, 60 25, 50 10 Z" fill="#362f28" stroke="#1d1916" strokeWidth="1.5" />
                <path d="M50 25 C45 30, 48 35, 42 42 C45 42, 50 38, 55 40 C52 35, 55 30, 50 25 Z" fill="#2d2620" />
                {/* Face folds / eyes */}
                <path d="M42 48 Q46 45 48 48" stroke="#100d0b" strokeWidth="2" fill="none" />
                <path d="M58 48 Q54 45 52 48" stroke="#100d0b" strokeWidth="2" fill="none" />
                <path d="M44 55 Q50 60 56 55" stroke="#100d0b" strokeWidth="2.5" fill="none" />
                {/* Hat Brim */}
                <path d="M15 70 C25 65, 75 65, 85 70 C90 73, 85 78, 50 78 C15 78, 10 73, 15 70 Z" fill="#26211c" stroke="#1d1916" strokeWidth="1.5" />
                <path d="M35 70 C40 68, 60 68, 65 70 C60 74, 40 74, 35 70 Z" fill="#b88a18" /> {/* Hat ribbon */}
              </motion.svg>
              <div style={styles.dustEmitter}>
                <motion.div
                  animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.8, 0.3] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <Sparkles size={20} color="#f3c23c" style={{ filter: 'drop-shadow(0 0 5px #f3c23c)' }} />
                </motion.div>
              </div>
            </div>

            <div style={styles.dialogueBox}>
              <p style={styles.text}>{displayText}</p>
            </div>

            <div style={styles.actions}>
              <button 
                onClick={handleNext} 
                disabled={isTyping} 
                style={{
                  ...styles.nextBtn,
                  opacity: isTyping ? 0.6 : 1,
                  cursor: isTyping ? 'default' : 'pointer'
                }}
              >
                {step === dialogue.length - 1 ? "Colocar Chapéu 🎩" : "Prosseguir ✨"}
              </button>
            </div>
          </motion.div>
        ) : !sorted ? (
          // Sorting Magic Ceremony Loading
          <motion.div
            key="sorting-stage"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={styles.sortingCeremony}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
              style={styles.magicRing}
            />
            <h2 style={styles.sortingTitle}>Analisando Linhagem de Código...</h2>
            <div style={styles.progressBarBg}>
              <motion.div 
                style={{ ...styles.progressBarFill, width: `${sortingProgress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
            <p style={styles.sortingSubtitle}>{sortingProgress}% da magia canalizada...</p>
          </motion.div>
        ) : (
          // Sorted Result (Lufa-Lufa!)
          <motion.div
            key="sorted-result"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            style={styles.resultContainer}
          >
            <motion.div
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 100, damping: 15 }}
              style={styles.crestWrapper}
            >
              {/* Lufa-Lufa Custom Minimal Shield Shield with Badger Silhouette */}
              <svg viewBox="0 0 100 120" style={styles.crestSvg}>
                {/* Shield Base */}
                <path d="M10 20 C10 10, 90 10, 90 20 C90 70, 50 110, 50 110 C50 110, 10 70, 10 20 Z" fill="#f3c23c" stroke="#1c1a17" strokeWidth="4" />
                {/* Black Diagonal stripes (Hufflepuff) */}
                <path d="M10 40 L60 102 C57 105, 53 108, 50 110 L10 65 Z" fill="#1c1a17" />
                <path d="M35 15 L90 78 L90 60 L48 13 Z" fill="#1c1a17" />
                
                {/* Badger silhouette (Texugo) */}
                <path d="M35 75 Q40 60 50 60 Q65 60 62 70 Q60 85 50 82 Q42 80 35 75 Z" fill="#f5f4f0" /> {/* Body */}
                <path d="M50 60 Q55 50 65 52 Q63 58 58 60 Z" fill="#1c1a17" /> {/* Head */}
                <path d="M58 55 Q62 55 64 56" stroke="#f5f4f0" strokeWidth="2" fill="none" /> {/* White stripe on badger head */}
                <path d="M42 80 L38 90 M48 82 L46 92 M58 80 L60 90 M52 82 L53 92" stroke="#1c1a17" strokeWidth="3" strokeLinecap="round" /> {/* Paws */}
                
                {/* House Banner */}
                <path d="M15 105 Q50 98 85 105 L85 115 Q50 108 15 115 Z" fill="#1c1a17" />
                <text x="50" y="112" fontSize="6.5" fontFamily="Cinzel" fontWeight="bold" fill="#f3c23c" textAnchor="middle">LUFA-LUFA</text>
              </svg>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              style={styles.houseAnnounce}
            >
              LUFA-LUFA!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              style={styles.houseQuote}
            >
              "Quem sabe é na Lufa-Lufa que você vai morar, onde seus moradores são justos e leais, pacientes, sinceros e não temem a dor do trabalho."
            </motion.p>

            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 }}
              onClick={onComplete}
              className="magic-btn"
              style={styles.enterBtn}
            >
              Entrar na Sala Comum 🚪✨
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const styles = {
  container: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: '#0c0b0a',
    backgroundImage: 'radial-gradient(circle at center, #1b1916 0%, #080807 100%)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 99999,
    overflow: 'hidden',
  },
  skipBtn: {
    position: 'absolute',
    top: '20px',
    right: '20px',
    background: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(243, 194, 60, 0.2)',
    color: '#aba296',
    padding: '8px 16px',
    borderRadius: '20px',
    fontFamily: 'Plus Jakarta Sans',
    fontSize: '0.85rem',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    zIndex: 100,
    outline: 'none',
  },
  contentCard: {
    width: '90%',
    maxWidth: '550px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
  },
  hatWrapper: {
    position: 'relative',
    width: '180px',
    height: '180px',
  },
  hatSvg: {
    width: '100%',
    height: '100%',
    filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.6))',
  },
  dustEmitter: {
    position: 'absolute',
    top: '30px',
    left: '80px',
  },
  dialogueBox: {
    width: '100%',
    minHeight: '120px',
    background: 'rgba(26, 24, 21, 0.6)',
    border: '1px solid rgba(243, 194, 60, 0.15)',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.3)',
    backdropFilter: 'blur(8px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontFamily: 'Lora',
    fontStyle: 'italic',
    fontSize: '1.15rem',
    color: '#f5f4f0',
    textAlign: 'center',
    lineHeight: '1.6',
  },
  actions: {
    marginTop: '10px',
  },
  nextBtn: {
    padding: '12px 28px',
    borderRadius: '30px',
    backgroundColor: '#b88a18',
    backgroundImage: 'linear-gradient(135deg, #b88a18, #f3c23c)',
    border: '1px solid #f3c23c',
    color: '#0e0d0c',
    fontFamily: 'Cinzel',
    fontWeight: 'bold',
    fontSize: '0.95rem',
    boxShadow: '0 4px 15px rgba(243, 194, 60, 0.3)',
    transition: 'all 0.3s ease',
    outline: 'none',
  },
  sortingCeremony: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '24px',
  },
  magicRing: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    border: '3px solid transparent',
    borderTopColor: '#f3c23c',
    borderBottomColor: '#f3c23c',
    boxShadow: '0 0 15px rgba(243, 194, 60, 0.4)',
  },
  sortingTitle: {
    fontFamily: 'Cinzel',
    fontSize: '1.3rem',
    color: '#f5f4f0',
    textAlign: 'center',
  },
  progressBarBg: {
    width: '300px',
    height: '8px',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    border: '1px solid rgba(243, 194, 60, 0.2)',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  progressBarFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #b88a18, #f3c23c)',
    boxShadow: '0 0 8px #f3c23c',
  },
  sortingSubtitle: {
    fontFamily: 'Plus Jakarta Sans',
    color: '#aba296',
    fontSize: '0.9rem',
  },
  resultContainer: {
    width: '90%',
    maxWidth: '500px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
  },
  crestWrapper: {
    width: '160px',
    height: '190px',
    filter: 'drop-shadow(0 15px 25px rgba(243, 194, 60, 0.3))',
    marginBottom: '20px',
  },
  crestSvg: {
    width: '100%',
    height: '100%',
  },
  houseAnnounce: {
    fontSize: '2.5rem',
    color: '#f3c23c',
    textShadow: '0 0 12px rgba(243, 194, 60, 0.6)',
    fontFamily: 'Cinzel Decorative',
    fontWeight: 'bold',
    marginBottom: '15px',
  },
  houseQuote: {
    fontFamily: 'Lora',
    fontStyle: 'italic',
    color: '#aba296',
    fontSize: '1rem',
    lineHeight: '1.6',
    marginBottom: '30px',
    padding: '0 15px',
  },
  enterBtn: {
    padding: '14px 32px',
    fontSize: '1rem',
  }
};

export default SortingHatIntro;
