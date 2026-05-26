import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, MapPin, Calendar, Award } from 'lucide-react';

const AboutMe = () => {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <section id="sobre" style={styles.section}>
      <div style={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="parchment-container"
          style={styles.newspaper}
        >
          {/* Newspaper Header */}
          <div style={styles.header}>
            <div style={styles.headerTop}>
              <span style={styles.issue}>Edição Nº 777 • Hogwarts</span>
              <h1 style={styles.newspaperTitle}>O Profeta Diário</h1>
              <span style={styles.price}>Preço: 5 Nuques</span>
            </div>
            <div style={styles.headerBar}>
              <span>Edição Especial • {currentDate}</span>
              <span>Lufa-Lufa Notícias</span>
            </div>
          </div>

          {/* Main Article Title */}
          <h2 style={styles.articleTitle}>
            ESTUDANTE DE ADS REVELA SEUS PODERES NO DESENVOLVIMENTO FRONTEND!
          </h2>

          <div style={styles.dividerDouble} />

          {/* Newspaper Body Layout */}
          <div style={styles.newspaperBody}>
            {/* Left Column: Magical Photo and Quick Stats */}
            <div style={styles.leftCol}>
              <div style={styles.magicPhotoFrame}>
                <div style={styles.magicPhoto}>
                  <div style={styles.magicalSilhouette}>
                    <img 
                      src="/profile.jpg" 
                      alt="Fernando R. dos Santos" 
                      style={styles.profileImg}
                      className="photo-moving"
                    />
                  </div>
                  <div style={styles.photoCaption}>
                    <span>Fernando R. dos Santos</span>
                    <span style={styles.photoMovingText}>[Retrato Animado por Feitiço]</span>
                  </div>
                </div>
              </div>

              {/* Quick Info scroll style */}
              <div style={styles.quickStats}>
                <h4 style={styles.statsTitle}>Registro do Ministério</h4>
                <div style={styles.statItem}>
                  <BookOpen size={16} />
                  <span>ADS (FATEC) - 2.5 anos</span>
                </div>
                <div style={styles.statItem}>
                  <Award size={16} />
                  <span>Frontend Witchcraft</span>
                </div>
                <div style={styles.statItem}>
                  <Calendar size={16} />
                  <span>Linhagem: Lufa-Lufa 🦡</span>
                </div>
                <div style={styles.statItem}>
                  <MapPin size={16} />
                  <span>São Paulo, Brasil</span>
                </div>
              </div>
            </div>

            {/* Right Column: Main Text */}
            <div style={styles.rightCol}>
              <p style={styles.paragraphLead}>
                <span style={styles.dropCap}>F</span>ernando Ribeiro dos Santos, um dedicado estudante de Análise e Desenvolvimento de Sistemas (ADS), vem traçando uma jornada brilhante de 2,5 anos no mundo da magia do Frontend. Aliando a estrutura lógica da engenharia de sistemas com a sensibilidade artística da criação de interfaces, ele se especializou na alquimia do desenvolvimento web.
              </p>
              
              <p style={styles.paragraph}>
                Pertencente à lendária casa **Lufa-Lufa**, conhecida pela paciência, lealdade e dedicação incansável, Fernando reflete essas qualidades em seu código. "A arte de debugar e otimizar componentes em React exige uma paciência monumental, algo que a Lufa-Lufa me ensina todos os dias", relata o jovem bruxo desenvolvedor.
              </p>
              
              <h3 style={styles.subArticleTitle}>Valores da Lufa-Lufa no Código</h3>
              <p style={styles.paragraph}>
                Sua ética profissional é guiada pela crença de que as interfaces de usuário devem ser inclusivas, limpas e justas (acessíveis). Trabalho em equipe e colaboração leal são os pilares de sua atuação em projetos acadêmicos e open-source. Seu portfólio de projetos demonstra o uso rigoroso de HTML5 semântico, JavaScript moderno (ES6+) e CSS avançado para criar transições fluidas e experiências verdadeiramente mágicas.
              </p>
              
              <blockquote style={styles.quote}>
                "Não tememos a dor do trabalho árduo para transformar layouts estáticos em portais mágicos interativos e responsivos."
              </blockquote>

              <p style={styles.paragraph}>
                Atualmente, Fernando concentra seus encantamentos no desenvolvimento do projeto **Carità**, uma plataforma desenhada para potencializar ações sociais (Cáritas) por meio de uma interface fluida, escalável e extremamente polida.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '80px 24px',
    background: 'radial-gradient(circle at bottom right, #171512 0%, #0e0d0c 100%)',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '900px',
    margin: '0 auto',
  },
  newspaper: {
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.6), inset 0 0 50px rgba(139,94,26,0.1)',
  },
  header: {
    borderBottom: '3px double #2b2214',
    paddingBottom: '16px',
    marginBottom: '20px',
    textAlign: 'center',
  },
  headerTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '10px',
  },
  issue: {
    fontFamily: 'Cinzel',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    color: '#3b2c15',
    textTransform: 'uppercase',
  },
  newspaperTitle: {
    fontFamily: 'Cinzel Decorative',
    fontSize: '3rem',
    fontWeight: 'bold',
    color: '#2b2214',
    margin: '0',
    flex: '1 1 100%',
    textAlign: 'center',
    '@media (min-width: 600px)': {
      flex: 'unset',
    },
  },
  price: {
    fontFamily: 'Cinzel',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    color: '#3b2c15',
    textTransform: 'uppercase',
  },
  headerBar: {
    borderTop: '1px solid #2b2214',
    borderBottom: '1px solid #2b2214',
    padding: '6px 0',
    marginTop: '12px',
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    fontFamily: 'Cinzel',
    color: '#3b2c15',
    textTransform: 'uppercase',
  },
  articleTitle: {
    fontFamily: 'Cinzel',
    fontSize: '1.6rem',
    fontWeight: 'bold',
    color: '#1a1208',
    textAlign: 'center',
    margin: '20px 0',
    lineHeight: '1.3',
  },
  dividerDouble: {
    height: '4px',
    borderTop: '1px solid #2b2214',
    borderBottom: '1px solid #2b2214',
    marginBottom: '24px',
  },
  newspaperBody: {
    display: 'grid',
    gridTemplateColumns: '300px 1fr',
    gap: '30px',
    alignItems: 'start',
    '@media (max-width: 768px)': {
      gridTemplateColumns: '1fr',
    },
  },
  leftCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  magicPhotoFrame: {
    border: '4px solid #3b2c15',
    borderRadius: '4px',
    padding: '8px',
    backgroundColor: '#dfd2ba',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  },
  magicPhoto: {
    backgroundColor: '#cdbfa5',
    border: '1px solid rgba(0,0,0,0.15)',
    padding: '16px 12px 10px 12px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  magicalSilhouette: {
    width: '100%',
    height: '240px',
    backgroundColor: '#bdaf96',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  profileImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
  },
  photoCaption: {
    marginTop: '12px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    fontFamily: 'Cinzel',
    fontSize: '0.8rem',
    fontWeight: 'bold',
    color: '#2b2214',
  },
  photoMovingText: {
    fontSize: '0.6rem',
    fontFamily: 'Plus Jakarta Sans',
    color: '#5c4e38',
    fontStyle: 'italic',
    letterSpacing: '0.05em',
  },
  quickStats: {
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
    border: '1px dashed #2b2214',
    borderRadius: '4px',
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  statsTitle: {
    fontFamily: 'Cinzel',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    color: '#2b2214',
    borderBottom: '1px solid #2b2214',
    paddingBottom: '4px',
    textTransform: 'uppercase',
  },
  statItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    fontSize: '0.85rem',
    color: '#3b2c15',
    fontWeight: '500',
  },
  rightCol: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  paragraphLead: {
    fontFamily: 'Lora',
    fontSize: '1.15rem',
    lineHeight: '1.7',
    color: '#1c170f',
    fontWeight: '600',
  },
  dropCap: {
    fontFamily: 'Cinzel Decorative',
    fontSize: '3.5rem',
    float: 'left',
    lineHeight: '0.8',
    paddingRight: '12px',
    paddingTop: '4px',
    color: '#b88a18',
  },
  paragraph: {
    fontFamily: 'Lora',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    color: '#2b2214',
    textAlign: 'justify',
  },
  subArticleTitle: {
    fontFamily: 'Cinzel',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#1a1208',
    marginTop: '12px',
    borderBottom: '1px solid rgba(43, 34, 20, 0.15)',
    paddingBottom: '6px',
  },
  quote: {
    fontFamily: 'Lora',
    fontStyle: 'italic',
    fontSize: '1.05rem',
    fontWeight: '600',
    color: '#5c4314',
    borderLeft: '3px solid #b88a18',
    paddingLeft: '16px',
    margin: '12px 0',
  },
};

// Add shifting animations for photo
const additionalStyles = `
  @keyframes photoMovingAnimation {
    0%, 100% {
      transform: scale(1.02) rotate(-0.5deg);
    }
    50% {
      transform: scale(1.05) rotate(0.5deg);
    }
  }
  .photo-moving {
    animation: photoMovingAnimation 6s ease-in-out infinite;
    filter: grayscale(100%) sepia(25%) contrast(1.1) brightness(0.92);
    transition: filter 0.5s ease, transform 0.5s ease;
  }
  .photo-moving:hover {
    filter: none;
    transform: scale(1.07) rotate(0deg) !important;
  }
`;

if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = additionalStyles;
  document.head.appendChild(styleEl);
}

export default AboutMe;
