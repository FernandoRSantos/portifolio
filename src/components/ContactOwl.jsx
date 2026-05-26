import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

const ContactOwl = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, folding, flying, success

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('folding');

    // Sequence the magical animations
    setTimeout(() => {
      setStatus('flying');
    }, 1200);

    setTimeout(() => {
      setStatus('success');
    }, 3200);
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setStatus('idle');
  };

  return (
    <section id="contato" style={styles.section}>
      {/* Flying Owl Animation Element */}
      {status === 'flying' && (
        <div style={styles.flyingOwlContainer}>
          <svg viewBox="0 0 100 60" style={styles.owlSvg}>
            {/* Minimalist animated flying owl silhouette with envelope */}
            <path
              d="M10 20 Q30 5 50 20 Q70 5 90 20 Q75 45 50 40 Q25 45 10 20 Z"
              fill="#dcd1ba"
              stroke="#8c6c30"
              strokeWidth="1.5"
            />
            {/* Owl eyes and beak */}
            <circle cx="45" cy="22" r="2" fill="#000" />
            <circle cx="55" cy="22" r="2" fill="#000" />
            <path d="M48 24 L50 27 L52 24 Z" fill="#b88a18" />
            {/* Envelope in claws */}
            <g transform="translate(42, 38) scale(0.6)">
              <rect x="0" y="0" width="26" height="18" fill="#ebdcb9" stroke="#5c4314" strokeWidth="1.5" rx="1" />
              <path d="M0 0 L13 10 L26 0" stroke="#5c4314" strokeWidth="1.5" fill="none" />
            </g>
          </svg>
        </div>
      )}

      <div style={styles.container}>
        <div style={styles.headingWrapper}>
          <div style={styles.mailIcon}>
            <Mail size={32} color="#f3c23c" style={{ filter: 'drop-shadow(0 0 8px #f3c23c)' }} />
          </div>
          <h2 style={styles.title}>Correio de Coruja</h2>
          <p style={styles.subtitle}>
            Escreva sua mensagem no pergaminho abaixo e envie via correio postal de Hogwarts. Uma coruja levará sua mensagem direto a Fernando.
          </p>
        </div>

        <div style={styles.letterWrapper}>
          <AnimatePresence mode="wait">
            {status === 'idle' || status === 'folding' || status === 'flying' ? (
              <motion.div
                key="letter-envelope"
                initial={{ opacity: 0, y: 30 }}
                animate={
                  status === 'folding'
                    ? {
                        scale: [1, 0.9, 0.4],
                        rotateX: [0, 45, 90],
                        rotateY: [0, -15, -45],
                        y: [0, 20, -100],
                        opacity: [1, 0.8, 0],
                        transition: { duration: 1.2, ease: 'easeInOut' },
                      }
                    : status === 'flying'
                    ? { opacity: 0 }
                    : { opacity: 1, y: 0 }
                }
                exit={{ opacity: 0 }}
                className="parchment-container"
                style={styles.letter}
              >
                {/* Wax Seal decorative top */}
                <div style={styles.waxSealTop}>
                  <div style={styles.sealCircle}>
                    <span style={styles.sealLetter}>H</span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} style={styles.form}>
                  <div style={styles.row}>
                    <div style={styles.inputGroup}>
                      <label style={styles.label}>Nome do Remetente</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Ex: Harry Potter"
                        style={styles.input}
                        disabled={status !== 'idle'}
                      />
                    </div>
                    <div style={styles.inputGroup}>
                      <label style={styles.label}>Sua Coruja (E-mail)</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="Ex: harry@hogwarts.edu"
                        style={styles.input}
                        disabled={status !== 'idle'}
                      />
                    </div>
                  </div>

                  <div style={styles.inputGroup}>
                    <label style={styles.label}>Conteúdo do Pergaminho (Mensagem)</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Escreva sua mensagem aqui..."
                      style={{ ...styles.input, ...styles.textarea }}
                      disabled={status !== 'idle'}
                    />
                  </div>

                  <button
                    type="submit"
                    className="magic-btn"
                    style={{
                      ...styles.submitBtn,
                      cursor: status !== 'idle' ? 'default' : 'pointer',
                    }}
                    disabled={status !== 'idle'}
                  >
                    <Send size={16} />
                    <span>Enviar via Coruja 🦉</span>
                  </button>
                </form>
              </motion.div>
            ) : (
              // Success Message
              <motion.div
                key="success-card"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="hufflepuff-card"
                style={styles.successCard}
              >
                <div style={styles.successIcon}>
                  <CheckCircle2 size={48} color="#f3c23c" />
                </div>
                <h3 style={styles.successTitle}>Mensagem Enviada com Sucesso!</h3>
                <p style={styles.successText}>
                  Seu pergaminho foi selado e entregue à coruja postal. Ela já está batendo asas em direção à Sala Comum da Lufa-Lufa para entregar a mensagem a Fernando Ribeiro.
                </p>
                <button onClick={handleReset} className="magic-btn-outline" style={styles.newLetterBtn}>
                  Escrever Novo Pergaminho 📜
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '100px 24px',
    background: '#0e0d0c',
    position: 'relative',
    overflow: 'hidden',
    borderTop: '1px solid rgba(243, 194, 60, 0.08)',
  },
  container: {
    maxWidth: '800px',
    margin: '0 auto',
    position: 'relative',
    zIndex: 2,
  },
  headingWrapper: {
    textAlign: 'center',
    marginBottom: '50px',
  },
  mailIcon: {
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
  letterWrapper: {
    width: '100%',
    perspective: '1000px',
  },
  letter: {
    padding: '40px 30px',
    borderRadius: '6px',
    position: 'relative',
  },
  waxSealTop: {
    display: 'flex',
    justifyContent: 'center',
    position: 'absolute',
    top: '-20px',
    left: '50%',
    transform: 'translateX(-50%)',
    zIndex: 5,
  },
  sealCircle: {
    width: '44px',
    height: '44px',
    backgroundColor: '#8b1e15',
    backgroundImage: 'radial-gradient(circle, #a82e22 0%, #68100a 100%)',
    border: '2px solid #5a0e08',
    borderRadius: '50%',
    boxShadow: '0 4px 10px rgba(0,0,0,0.4)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sealLetter: {
    fontFamily: 'Cinzel',
    color: '#ebd5b0',
    fontWeight: 'bold',
    fontSize: '1.4rem',
    lineHeight: '1',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    marginTop: '10px',
  },
  row: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '20px',
    '@media (max-width: 600px)': {
      gridTemplateColumns: '1fr',
    },
  },
  inputGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontFamily: 'Cinzel',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    color: '#3b2f1c',
  },
  input: {
    backgroundColor: 'rgba(0, 0, 0, 0.04)',
    border: 'none',
    borderBottom: '2px solid #b89d70',
    padding: '12px 14px',
    fontFamily: 'Lora',
    fontSize: '1rem',
    color: '#2b2214',
    outline: 'none',
    transition: 'border-color 0.3s ease',
    borderRadius: '2px',
    ':focus': {
      borderBottomColor: '#8c1a10',
    },
  },
  textarea: {
    minHeight: '150px',
    resize: 'vertical',
    border: '1px solid rgba(184, 157, 112, 0.5)',
    borderBottom: '2px solid #b89d70',
    borderRadius: '4px',
  },
  submitBtn: {
    alignSelf: 'center',
    marginTop: '10px',
  },
  flyingOwlContainer: {
    position: 'fixed',
    top: '30%',
    left: '-10%',
    width: '120px',
    height: '80px',
    zIndex: 99999,
    pointerEvents: 'none',
    animation: 'owlFly 2.2s linear forwards',
  },
  owlSvg: {
    width: '100%',
    height: '100%',
    filter: 'drop-shadow(0 10px 15px rgba(0,0,0,0.5))',
  },
  successCard: {
    backgroundColor: 'rgba(26, 24, 21, 0.8)',
    textAlign: 'center',
    padding: '40px 30px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '20px',
  },
  successIcon: {
    filter: 'drop-shadow(0 0 10px rgba(243,194,60,0.4))',
  },
  successTitle: {
    fontSize: '1.5rem',
    color: '#f3c23c',
  },
  successText: {
    fontFamily: 'Lora',
    color: '#aba296',
    lineHeight: '1.6',
    maxWidth: '550px',
  },
  newLetterBtn: {
    marginTop: '10px',
  },
};

// Add input focus rules dynamically
const cssFocusRules = `
  input:focus, textarea:focus {
    border-bottom-color: #8b1e15 !important;
    background-color: rgba(0, 0, 0, 0.02) !important;
  }
`;

if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = cssFocusRules;
  document.head.appendChild(styleEl);
}

export default ContactOwl;
