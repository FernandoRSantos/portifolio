import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flower2, Info, AlertTriangle } from 'lucide-react';

const PlantCard = ({ plant, isSelected, onClick }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      style={{
        ...styles.plantCard,
        borderColor: isSelected ? plant.color : 'rgba(243, 194, 60, 0.15)',
        boxShadow: isSelected ? `0 10px 30px rgba(0, 0, 0, 0.4), 0 0 15px ${plant.color}33` : styles.plantCard.boxShadow,
      }}
      whileHover={{ y: -6 }}
      className="hufflepuff-card"
    >
      <div style={styles.plantVisual}>
        {plant.plantSvg(isHovered || isSelected)}
      </div>
      <h3 style={{ ...styles.plantName, color: isSelected ? plant.color : '#f5f4f0' }}>{plant.name}</h3>
      <span style={styles.plantSkill}>{plant.skill}</span>
      
      <div style={styles.clickPrompt}>
        <Info size={12} />
        <span>{isSelected ? "Clique para fechar" : "Clique para inspecionar"}</span>
      </div>
    </motion.div>
  );
};

const SkillsGreenhouse = () => {
  const [activePlant, setActivePlant] = useState(null);

  const plantSkills = [
    {
      id: 'react',
      name: 'Mandrágora',
      skill: 'React.js & SPAs',
      desc: 'Cria componentes dinâmicos e eficientes. Cuidado! Ao clicar, ela emite um grito de alta performance (Hooks, State, Virtual DOM e arquitetura de componentes).',
      level: 'Avançado (Feitiço Forte)',
      color: '#f3c23c',
      plantSvg: (isHovered) => (
        <svg viewBox="0 0 100 100" style={styles.plantSvgEl}>
          {/* Pot */}
          <path d="M30 65 L70 65 L65 90 L35 90 Z" fill="#7a4b2c" stroke="#3b1f0b" strokeWidth="2" />
          <rect x="25" y="60" width="50" height="6" rx="2" fill="#5c341b" />
          {/* Mandrake face inside pot */}
          <motion.g
            animate={isHovered ? {
              y: [0, -12, 0],
              rotate: [0, -5, 5, -5, 5, 0]
            } : { y: 0 }}
            transition={{ repeat: Infinity, duration: 0.6 }}
          >
            <circle cx="50" cy="50" r="16" fill="#a89a80" stroke="#5c4e36" strokeWidth="2" />
            <path d="M42 46 Q45 42 46 47 M58 46 Q55 42 54 47" stroke="#4a3e29" strokeWidth="2" fill="none" /> {/* Eyes */}
            <circle cx="50" cy="54" r="5" fill="#4a3e29" /> {/* Screaming mouth */}
            {/* Roots */}
            <path d="M34 50 Q28 65 24 55" stroke="#5c4e36" strokeWidth="2" fill="none" />
            <path d="M66 50 Q72 65 76 55" stroke="#5c4e36" strokeWidth="2" fill="none" />
            {/* Leaves on head */}
            <path d="M50 34 Q45 15 35 22 Q42 32 50 34 Z" fill="#2a5a3b" />
            <path d="M50 34 Q55 15 65 22 Q58 32 50 34 Z" fill="#2a5a3b" />
            <path d="M50 34 Q50 10 50 34 Z" fill="#1e442a" />
          </motion.g>
        </svg>
      )
    },
    {
      id: 'css',
      name: 'Visgo do Diabo',
      skill: 'CSS3, Sass & Design System',
      desc: 'Uma planta traiçoeira que se espalha e abraça toda a tela. Quanto mais você luta, mais ela aperta. Domínio de animações fluidas, Flexbox, Grid Layout, responsividade e Design System.',
      level: 'Avançado (Feitiço Forte)',
      color: '#4e9a66',
      plantSvg: (isHovered) => (
        <svg viewBox="0 0 100 100" style={styles.plantSvgEl}>
          {/* Pot */}
          <path d="M30 65 L70 65 L65 90 L35 90 Z" fill="#555" stroke="#222" strokeWidth="2" />
          <rect x="25" y="60" width="50" height="6" rx="2" fill="#444" />
          {/* Vines */}
          <g>
            <motion.path
              d="M50 60 Q30 35 15 45 Q5 55 20 60"
              fill="none"
              stroke="#1a472a"
              strokeWidth="4"
              strokeLinecap="round"
              animate={isHovered ? {
                d: [
                  "M50 60 Q30 35 15 45 Q5 55 20 60",
                  "M50 60 Q20 20 10 40 Q5 60 25 58",
                  "M50 60 Q30 35 15 45 Q5 55 20 60"
                ]
              } : {}}
              transition={{ repeat: Infinity, duration: 4 }}
            />
            <motion.path
              d="M50 60 Q70 35 85 45 Q95 55 80 60"
              fill="none"
              stroke="#1e4d2e"
              strokeWidth="4.5"
              strokeLinecap="round"
              animate={isHovered ? {
                d: [
                  "M50 60 Q70 35 85 45 Q95 55 80 60",
                  "M50 60 Q80 20 90 40 Q95 60 75 58",
                  "M50 60 Q70 35 85 45 Q95 55 80 60"
                ]
              } : {}}
              transition={{ repeat: Infinity, duration: 4, delay: 0.5 }}
            />
            <motion.path
              d="M50 60 Q50 25 45 15"
              fill="none"
              stroke="#2e663f"
              strokeWidth="3.5"
              strokeLinecap="round"
              animate={isHovered ? {
                d: [
                  "M50 60 Q50 25 45 15",
                  "M50 60 Q60 20 50 10",
                  "M50 60 Q50 25 45 15"
                ]
              } : {}}
              transition={{ repeat: Infinity, duration: 3 }}
            />
          </g>
        </svg>
      )
    },
    {
      id: 'js',
      name: 'Salgueiro Lutador',
      skill: 'JavaScript ES6+ & APIs',
      desc: 'Seus galhos se agitam violentamente contra invasores. Inteligência e reatividade dinâmica. Domínio de JavaScript puro, manipulação assíncrona (Promises/Fetch), tratamento de eventos e lógica complexa.',
      level: 'Avançado (Feitiço Forte)',
      color: '#d4a325',
      plantSvg: (isHovered) => (
        <svg viewBox="0 0 100 100" style={styles.plantSvgEl}>
          {/* Pot */}
          <path d="M30 65 L70 65 L65 90 L35 90 Z" fill="#8d7257" stroke="#4a3725" strokeWidth="2" />
          <rect x="25" y="60" width="50" height="6" rx="2" fill="#6d543b" />
          {/* Trunk */}
          <path d="M46 60 L54 60 L56 35 L44 35 Z" fill="#4d321d" stroke="#2c1b0f" strokeWidth="1.5" />
          {/* Branches */}
          <motion.g
            animate={isHovered ? {
              rotate: [-5, 5, -5]
            } : {}}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            style={{ originX: '50px', originY: '35px' }}
          >
            {/* Left Branch */}
            <motion.path
              d="M44 35 Q20 30 15 15"
              fill="none"
              stroke="#4d321d"
              strokeWidth="4"
              strokeLinecap="round"
              animate={isHovered ? { rotate: [-10, 10, -10] } : {}}
              transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
            />
            {/* Right Branch */}
            <motion.path
              d="M56 35 Q80 30 85 15"
              fill="none"
              stroke="#4d321d"
              strokeWidth="4"
              strokeLinecap="round"
              animate={isHovered ? { rotate: [10, -10, 10] } : {}}
              transition={{ repeat: Infinity, duration: 0.8, ease: "easeInOut" }}
            />
            {/* Middle Branch */}
            <path d="M50 35 Q50 20 60 10" fill="none" stroke="#3b2413" strokeWidth="3" strokeLinecap="round" />
          </motion.g>
        </svg>
      )
    },
    {
      id: 'git',
      name: 'Ameixa Dirigível',
      skill: 'Git, GitHub & Projetos',
      desc: 'Planta flutuante que produz ameixas de cor laranja-vibrante. Aumenta a habilidade de enxergar o invisível e gerenciar ramificações de código. Foco em controle de versão, Git Flow e colaboração de equipes.',
      level: 'Intermediário (Feitiço Médio)',
      color: '#ff8a3c',
      plantSvg: (isHovered) => (
        <svg viewBox="0 0 100 100" style={styles.plantSvgEl}>
          {/* Pot */}
          <path d="M30 65 L70 65 L65 90 L35 90 Z" fill="#6d8085" stroke="#374448" strokeWidth="2" />
          <rect x="25" y="60" width="50" height="6" rx="2" fill="#4d5c60" />
          {/* Stem & Leaves */}
          <path d="M50 60 Q50 35 48 30" fill="none" stroke="#2a5a3b" strokeWidth="3.5" />
          <path d="M48 30 Q35 25 38 40" fill="#2a5a3b" />
          <path d="M48 30 Q65 25 58 40" fill="#2a5a3b" />
          {/* Floating Plums (Plums rise when hovered) */}
          <g>
            <motion.circle
              cx="38"
              cy="25"
              r="7"
              fill="#ff6b35"
              stroke="#b53c15"
              strokeWidth="1.5"
              animate={isHovered ? {
                y: [-5, -15, -5],
                x: [-2, 2, -2]
              } : { y: 0 }}
              transition={{ repeat: Infinity, duration: 2.2 }}
            />
            <motion.circle
              cx="58"
              cy="20"
              r="8.5"
              fill="#ff6b35"
              stroke="#b53c15"
              strokeWidth="1.5"
              animate={isHovered ? {
                y: [-8, -20, -8],
                x: [2, -2, 2]
              } : { y: 0 }}
              transition={{ repeat: Infinity, duration: 1.8, delay: 0.3 }}
            />
            <motion.circle
              cx="48"
              cy="12"
              r="6"
              fill="#ff8a5c"
              stroke="#b53c15"
              strokeWidth="1"
              animate={isHovered ? {
                y: [-12, -25, -12],
                x: [-1, 3, -1]
              } : { y: 0 }}
              transition={{ repeat: Infinity, duration: 2.5, delay: 0.6 }}
            />
          </g>
        </svg>
      )
    }
  ];

  return (
    <section id="skills" style={styles.section}>
      {/* Background Magical glow spots */}
      <div style={styles.glowSpot1} />
      <div style={styles.glowSpot2} />

      <div style={styles.container}>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={styles.headingWrapper}
        >
          <div style={styles.greenhouseIcon}>
            <Flower2 size={32} color="#f3c23c" style={{ filter: 'drop-shadow(0 0 8px #f3c23c)' }} />
          </div>
          <h2 style={styles.title}>A Estufa de Herbologia</h2>
          <p style={styles.subtitle}>
            Aproxima-se com cautela. Passe o mouse sobre os vasos de plantas mágicas para ver as habilidades de Fernando crescerem e clique nelas para revelar a bula ministerial de competências.
          </p>
        </motion.div>

        {/* Plants Grid */}
        <div style={styles.grid}>
          {plantSkills.map((plant) => {
            const isSelected = activePlant?.id === plant.id;

            return (
              <PlantCard
                key={plant.id}
                plant={plant}
                isSelected={isSelected}
                onClick={() => setActivePlant(isSelected ? null : plant)}
              />
            );
          })}
        </div>

        {/* Plant Details Panel (Shows up dynamically) */}
        <AnimatePresence>
          {activePlant && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              style={{
                ...styles.detailsPanel,
                borderColor: activePlant.color,
                boxShadow: `0 10px 40px rgba(0,0,0,0.6), 0 0 20px ${activePlant.color}22`
              }}
            >
              <div style={styles.detailsHeader}>
                <div>
                  <h4 style={{ ...styles.detailsTitle, color: activePlant.color }}>
                    Catálogo de Herbologia: {activePlant.name}
                  </h4>
                  <span style={styles.detailsSkill}>{activePlant.skill}</span>
                </div>
                <button onClick={() => setActivePlant(null)} style={styles.closeBtn}>✕</button>
              </div>

              <div style={styles.divider} />

              <div style={styles.detailsBody}>
                <p style={styles.detailsDesc}>{activePlant.desc}</p>
                
                <div style={styles.detailsMetadata}>
                  <div style={styles.metaItem}>
                    <AlertTriangle size={16} color={activePlant.color} />
                    <span><strong>Nível de Perigo/Classificação: </strong>{activePlant.level}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '100px 24px',
    background: '#12110f',
    position: 'relative',
    overflow: 'hidden',
    borderTop: '1px solid rgba(243, 194, 60, 0.08)',
    borderBottom: '1px solid rgba(243, 194, 60, 0.08)',
  },
  glowSpot1: {
    position: 'absolute',
    top: '10%',
    left: '5%',
    width: '350px',
    height: '350px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(42, 90, 59, 0.12) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  glowSpot2: {
    position: 'absolute',
    bottom: '10%',
    right: '5%',
    width: '300px',
    height: '300px',
    borderRadius: '50%',
    background: 'radial-gradient(circle, rgba(243, 194, 60, 0.07) 0%, transparent 70%)',
    pointerEvents: 'none',
  },
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 2,
  },
  headingWrapper: {
    textAlign: 'center',
    marginBottom: '50px',
  },
  greenhouseIcon: {
    display: 'inline-flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    background: 'rgba(243, 194, 60, 0.08)',
    border: '1px solid rgba(243, 194, 60, 0.2)',
    marginBottom: '16px',
  },
  title: {
    fontSize: '2.2rem',
    marginBottom: '16px',
    textShadow: '0 0 10px rgba(243,194,60,0.2)',
  },
  subtitle: {
    color: '#aba296',
    maxWidth: '650px',
    margin: '0 auto',
    fontSize: '1rem',
    lineHeight: '1.6',
    fontFamily: 'Lora',
    fontStyle: 'italic',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '24px',
    marginBottom: '40px',
  },
  plantCard: {
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    padding: '24px',
    background: 'rgba(20, 19, 17, 0.8)',
    border: '1px solid rgba(243, 194, 60, 0.15)',
    boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.4)',
  },
  plantVisual: {
    width: '120px',
    height: '120px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '16px',
    filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
  },
  plantSvgEl: {
    width: '100%',
    height: '100%',
  },
  plantName: {
    fontSize: '1.25rem',
    fontWeight: 'bold',
    marginBottom: '6px',
    transition: 'color 0.3s ease',
  },
  plantSkill: {
    fontSize: '0.85rem',
    color: '#aba296',
    fontWeight: '500',
    fontFamily: 'Plus Jakarta Sans',
    marginBottom: '14px',
  },
  clickPrompt: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.75rem',
    color: '#aba296',
    marginTop: 'auto',
    opacity: 0.6,
  },
  detailsPanel: {
    background: '#1a1815',
    border: '1px solid',
    borderRadius: '12px',
    padding: '24px',
    marginTop: '30px',
    position: 'relative',
    textAlign: 'left',
  },
  detailsHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'start',
  },
  detailsTitle: {
    fontSize: '1.4rem',
    marginBottom: '4px',
  },
  detailsSkill: {
    fontSize: '0.9rem',
    color: '#aba296',
    fontFamily: 'Plus Jakarta Sans',
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    color: '#aba296',
    fontSize: '1.2rem',
    cursor: 'pointer',
    padding: '4px',
    transition: 'color 0.2s',
    outline: 'none',
    ':hover': {
      color: '#f5f4f0',
    }
  },
  divider: {
    height: '1px',
    backgroundColor: 'rgba(243, 194, 60, 0.15)',
    margin: '16px 0',
  },
  detailsBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  detailsDesc: {
    fontFamily: 'Lora',
    fontSize: '1rem',
    lineHeight: '1.6',
    color: '#f5f4f0',
  },
  detailsMetadata: {
    display: 'flex',
    gap: '24px',
    marginTop: '8px',
  },
  metaItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.85rem',
    color: '#aba296',
  },
};

export default SkillsGreenhouse;
