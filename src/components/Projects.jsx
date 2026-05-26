import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Book, GitFork, ExternalLink, Sparkles } from 'lucide-react';

const Projects = () => {
  const [openBookId, setOpenBookId] = useState(null);

  const projectsList = [
    {
      id: 'carita',
      title: 'Projeto Carità',
      badge: 'Feitiço Principal (Destaque)',
      github: 'https://github.com/ProjetoCarita/Front-End-Carita',
      desc: 'O Carità é uma plataforma web inovadora voltada a facilitar e gerenciar ações sociais e de caridade. Projetado com carinho, o sistema conecta doadores, voluntários e entidades carentes, simplificando o processo de doação de mantimentos, roupas e serviços odontológicos/culturais. Uma verdadeira ponte mágica de impacto social positivo.',
      ingredients: ['HTML5 Semântico', 'TypeScript/React', 'Vanilla CSS', 'Componentização Modular', 'Git Flow'],
      color: '#f3c23c',
    },
    {
      id: 'potions',
      title: 'Alquimia Rest API',
      badge: 'Alquimia Acadêmica',
      github: '#',
      desc: 'Um catálogo alquímico interativo e simulador de poções mágicas. Permite aos estudantes de ADS buscarem ingredientes raros da estufa de herbologia e misturá-los em um caldeirão virtual, validando reações químicas e tempos de cozimento através de uma API robusta.',
      ingredients: ['JavaScript (ES6)', 'Node.js/Express', 'RESTful API', 'JSON Validation', 'Magia Assíncrona'],
      color: '#aba296',
    },
    {
      id: 'maroto',
      title: 'Mapa do Dev Maroto',
      badge: 'Feitiço de Localização',
      github: '#',
      desc: 'Inspirado no lendário Mapa do Maroto, este aplicativo de monitoramento geolocalizado permite visualizar em tempo real onde estão os desenvolvedores da guilda acadêmica no campus. Integra dados de mapas e atualizações instantâneas via WebSockets.',
      ingredients: ['React', 'Leaflet Map API', 'WebSockets', 'Tailored CSS', 'Geolocation API'],
      color: '#2a5a3b',
    }
  ];

  return (
    <section id="projetos" style={styles.section}>
      <div style={styles.container}>
        <div style={styles.headingWrapper}>
          <div style={styles.bookIcon}>
            <Book size={32} color="#f3c23c" style={{ filter: 'drop-shadow(0 0 8px #f3c23c)' }} />
          </div>
          <h2 style={styles.title}>O Cálice de Projetos</h2>
          <p style={styles.subtitle}>
            Uma biblioteca de grimórios antigos contendo os projetos de Fernando. Clique em um livro para abri-lo e ler a sua fórmula mágica de código.
          </p>
        </div>

        {/* Shelf Grid */}
        <div style={styles.shelf}>
          {projectsList.map((project) => {
            const isBookOpen = openBookId === project.id;

            return (
              <div key={project.id} style={styles.bookWrapper}>
                {/* 3D Book Container */}
                <motion.div
                  onClick={() => setOpenBookId(isBookOpen ? null : project.id)}
                  style={{
                    ...styles.book,
                    borderLeftColor: project.color,
                  }}
                  whileHover={{ 
                    scale: isBookOpen ? 1 : 1.05, 
                    rotateY: isBookOpen ? 0 : -10,
                    boxShadow: `0 20px 35px rgba(0,0,0,0.5), 0 0 15px ${project.color}33`
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Book Spine */}
                  <div style={{ ...styles.bookSpine, backgroundColor: project.color }}>
                    <div style={styles.spineText}>{project.title}</div>
                  </div>

                  {/* Book Cover */}
                  <div style={styles.bookCover}>
                    <div style={styles.coverEmblem}>
                      <Sparkles size={28} color={project.color} style={{ opacity: 0.6 }} />
                    </div>
                    <h3 style={styles.bookTitle}>{project.title}</h3>
                    <span style={styles.bookBadge}>{project.badge}</span>
                    <span style={styles.openPrompt}>[Clique para Abrir]</span>
                  </div>
                </motion.div>

                {/* Open Book Overlay / Panel */}
                <AnimatePresence>
                  {isBookOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      style={styles.openBookPanel}
                    >
                      <div style={styles.parchmentPage}>
                        <div style={styles.pageHeader}>
                          <div>
                            <h4 style={styles.pageTitle}>{project.title}</h4>
                            <span style={styles.pageBadge}>{project.badge}</span>
                          </div>
                          <button onClick={(e) => { e.stopPropagation(); setOpenBookId(null); }} style={styles.closeBtn}>✕</button>
                        </div>

                        <div style={styles.divider} />

                        <p style={styles.pageDesc}>{project.desc}</p>

                        <h5 style={styles.ingHeader}>Ingredientes Mágicos (Tecnologias):</h5>
                        <div style={styles.ingredientsList}>
                          {project.ingredients.map((ing) => (
                            <span key={ing} style={styles.ingredientBadge}>
                              🧪 {ing}
                            </span>
                          ))}
                        </div>

                        <div style={styles.divider} />

                        <div style={styles.pageActions}>
                          {project.github !== '#' ? (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="magic-btn"
                              style={styles.actionBtn}
                            >
                              <GitFork size={16} />
                              <span>Acessar Grimório (GitHub)</span>
                              <ExternalLink size={14} />
                            </a>
                          ) : (
                            <span style={styles.secretProjectText}>
                              🔒 Grimório trancado nas masmorras acadêmicas (Privado)
                            </span>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '100px 24px',
    background: 'radial-gradient(circle at top left, #171512 0%, #0e0d0c 100%)',
    position: 'relative',
    overflow: 'hidden',
  },
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
  },
  headingWrapper: {
    textAlign: 'center',
    marginBottom: '60px',
  },
  bookIcon: {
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
    maxWidth: '600px',
    margin: '0 auto',
    fontSize: '1rem',
    lineHeight: '1.6',
    fontFamily: 'Lora',
    fontStyle: 'italic',
  },
  shelf: {
    display: 'flex',
    flexDirection: 'column',
    gap: '40px',
  },
  bookWrapper: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    position: 'relative',
    width: '100%',
  },
  book: {
    width: '260px',
    height: '340px',
    background: '#2b1b11',
    backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.05) 0%, rgba(0,0,0,0.25) 100%)',
    border: '2px solid #1a0e08',
    borderLeft: '14px solid',
    borderRadius: '4px 12px 12px 4px',
    boxShadow: '0 15px 30px rgba(0,0,0,0.4)',
    cursor: 'pointer',
    position: 'relative',
    display: 'flex',
    perspective: '1000px',
    transition: 'all 0.4s ease',
  },
  bookSpine: {
    position: 'absolute',
    top: 0,
    left: '-14px',
    width: '14px',
    height: '100%',
    borderRadius: '2px 0 0 2px',
    borderRight: '1px solid rgba(0,0,0,0.3)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  spineText: {
    display: 'none', // hidden on spine since we display on cover
  },
  bookCover: {
    width: '100%',
    height: '100%',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    gap: '12px',
  },
  coverEmblem: {
    width: '50px',
    height: '50px',
    border: '1px solid rgba(255,255,255,0.08)',
    borderRadius: '50%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '8px',
  },
  bookTitle: {
    fontSize: '1.25rem',
    fontFamily: 'Cinzel',
    color: '#dfd5be',
    fontWeight: 'bold',
    lineHeight: '1.4',
  },
  bookBadge: {
    fontSize: '0.65rem',
    color: '#f3c23c',
    border: '1px solid rgba(243, 194, 60, 0.3)',
    padding: '2px 8px',
    borderRadius: '10px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontFamily: 'Plus Jakarta Sans',
    fontWeight: 'bold',
  },
  openPrompt: {
    fontSize: '0.75rem',
    color: '#aba296',
    fontStyle: 'italic',
    marginTop: '16px',
    opacity: 0.6,
  },
  openBookPanel: {
    marginTop: '24px',
    width: '100%',
    maxWidth: '700px',
    zIndex: 10,
  },
  parchmentPage: {
    backgroundColor: '#ebdcb9',
    backgroundImage: 'radial-gradient(circle, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.08) 100%)',
    border: '1px solid #d4c49d',
    boxShadow: '0 12px 36px rgba(0,0,0,0.4), inset 0 0 30px rgba(139,94,26,0.12)',
    borderRadius: '8px',
    padding: '30px',
    color: '#2b2214',
    textAlign: 'left',
    animation: 'pageOpen 0.5s ease-out forwards',
  },
  pageHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'start',
  },
  pageTitle: {
    fontSize: '1.5rem',
    color: '#201709',
    fontFamily: 'Cinzel',
    fontWeight: 'bold',
    marginBottom: '4px',
  },
  pageBadge: {
    fontSize: '0.75rem',
    color: '#8c6710',
    fontWeight: 'bold',
    fontFamily: 'Plus Jakarta Sans',
  },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    color: '#5c4d36',
    fontSize: '1.2rem',
    cursor: 'pointer',
    padding: '4px',
    outline: 'none',
  },
  divider: {
    height: '1px',
    backgroundColor: 'rgba(92, 77, 54, 0.2)',
    margin: '16px 0',
  },
  pageDesc: {
    fontFamily: 'Lora',
    fontSize: '1rem',
    lineHeight: '1.6',
    color: '#2b2214',
    marginBottom: '20px',
    textAlign: 'justify',
  },
  ingHeader: {
    fontFamily: 'Cinzel',
    fontSize: '0.9rem',
    color: '#201709',
    fontWeight: 'bold',
    marginBottom: '10px',
  },
  ingredientsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '24px',
  },
  ingredientBadge: {
    fontSize: '0.8rem',
    backgroundColor: 'rgba(92, 77, 54, 0.08)',
    border: '1px solid rgba(92, 77, 54, 0.2)',
    padding: '4px 10px',
    borderRadius: '4px',
    color: '#3b2f1c',
    fontWeight: '500',
    fontFamily: 'Plus Jakarta Sans',
  },
  pageActions: {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
  actionBtn: {
    color: '#0e0d0c',
    fontWeight: 'bold',
    fontFamily: 'Cinzel',
  },
  secretProjectText: {
    fontSize: '0.85rem',
    color: '#6d5a3c',
    fontStyle: 'italic',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  }
};

export default Projects;
