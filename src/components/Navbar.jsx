import React, { useState } from 'react';
import { Sparkles, Menu, X, Flame, Sun, Wind, Ban } from 'lucide-react';

const Navbar = ({ activeSpell, onSpellChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showSpellMenu, setShowSpellMenu] = useState(false);

  const navigation = [
    { name: 'Sobre Mim', href: '#sobre' },
    { name: 'Herbologia', href: '#skills' },
    { name: 'Projetos', href: '#projetos' },
    { name: 'Correio', href: '#contato' },
  ];

  const spells = [
    { id: 'none', name: 'Nox', desc: 'Desativar Magia', icon: Ban, color: '#aba296' },
    { id: 'lumos', name: 'Lumos', desc: 'Lanterna Mágica', icon: Sun, color: '#f3c23c' },
    { id: 'patronus', name: 'Patronus', desc: 'Névoa Prateada', icon: Wind, color: '#aae0f5' },
    { id: 'incendio', name: 'Incendio', desc: 'Faíscas de Fogo', icon: Flame, color: '#ff6b4a' },
  ];

  const handleSpellSelect = (spellId) => {
    onSpellChange(spellId);
    setShowSpellMenu(false);
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.navContainer}>
        {/* Logo */}
        <a href="#" style={styles.logo}>
          F. Ribeiro <span style={styles.houseTag}>LUFA-LUFA</span>
        </a>

        {/* Desktop Menu */}
        <div style={styles.desktopMenu}>
          {navigation.map((item) => (
            <a key={item.name} href={item.href} style={styles.navLink}>
              {item.name}
            </a>
          ))}

          {/* Spell Selector Dropdown */}
          <div style={styles.spellDropdownWrapper}>
            <button
              onClick={() => setShowSpellMenu(!showSpellMenu)}
              style={{
                ...styles.spellSelectorBtn,
                borderColor: spells.find(s => s.id === activeSpell)?.color || 'rgba(243, 194, 60, 0.3)'
              }}
            >
              <Sparkles size={16} color={spells.find(s => s.id === activeSpell)?.color || '#f3c23c'} />
              <span>Varinha: {spells.find(s => s.id === activeSpell)?.name}</span>
            </button>

            {showSpellMenu && (
              <div style={styles.spellMenu}>
                <p style={styles.spellMenuHeader}>Selecione um Feitiço</p>
                {spells.map((spell) => {
                  const Icon = spell.icon;
                  const isSelected = activeSpell === spell.id;
                  return (
                    <button
                      key={spell.id}
                      onClick={() => handleSpellSelect(spell.id)}
                      style={{
                        ...styles.spellMenuItem,
                        backgroundColor: isSelected ? 'rgba(243, 194, 60, 0.1)' : 'transparent',
                      }}
                    >
                      <Icon size={16} color={spell.color} />
                      <div style={styles.spellItemText}>
                        <span style={{ ...styles.spellName, color: spell.color }}>{spell.name}</span>
                        <span style={styles.spellDesc}>{spell.desc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <div style={styles.mobileActions}>
          <div style={styles.spellDropdownWrapper}>
            <button
              onClick={() => setShowSpellMenu(!showSpellMenu)}
              style={{
                ...styles.spellSelectorBtn,
                padding: '6px 12px',
                fontSize: '0.8rem',
                borderColor: spells.find(s => s.id === activeSpell)?.color || 'rgba(243, 194, 60, 0.3)'
              }}
            >
              <Sparkles size={14} color={spells.find(s => s.id === activeSpell)?.color || '#f3c23c'} />
            </button>
            
            {showSpellMenu && (
              <div style={{ ...styles.spellMenu, right: isOpen ? '-40px' : '0' }}>
                {spells.map((spell) => {
                  const Icon = spell.icon;
                  const isSelected = activeSpell === spell.id;
                  return (
                    <button
                      key={spell.id}
                      onClick={() => handleSpellSelect(spell.id)}
                      style={{
                        ...styles.spellMenuItem,
                        backgroundColor: isSelected ? 'rgba(243, 194, 60, 0.1)' : 'transparent',
                      }}
                    >
                      <Icon size={16} color={spell.color} />
                      <div style={styles.spellItemText}>
                        <span style={{ ...styles.spellName, color: spell.color }}>{spell.name}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} style={styles.mobileMenuBtn}>
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div style={styles.mobileDrawer}>
          {navigation.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              style={styles.mobileNavLink}
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    zIndex: 990,
    background: 'rgba(14, 13, 12, 0.8)',
    backdropFilter: 'blur(16px)',
    WebkitBackdropFilter: 'blur(16px)',
    borderBottom: '1px solid rgba(243, 194, 60, 0.15)',
    boxShadow: '0 4px 30px rgba(0, 0, 0, 0.5)',
  },
  navContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '16px 24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    fontFamily: 'Cinzel',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#f5f4f0',
    textDecoration: 'none',
    letterSpacing: '0.05em',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  houseTag: {
    fontSize: '0.65rem',
    backgroundColor: '#f3c23c',
    color: '#0e0d0c',
    padding: '2px 6px',
    borderRadius: '4px',
    fontWeight: 'bold',
    letterSpacing: '0.1em',
    fontFamily: 'Plus Jakarta Sans',
  },
  desktopMenu: {
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    '@media (max-width: 768px)': {
      display: 'none',
    },
  },
  navLink: {
    fontFamily: 'Plus Jakarta Sans',
    color: '#aba296',
    textDecoration: 'none',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: 'color 0.3s ease',
    ':hover': {
      color: '#f3c23c',
    },
  },
  spellDropdownWrapper: {
    position: 'relative',
  },
  spellSelectorBtn: {
    background: 'rgba(26, 24, 21, 0.6)',
    border: '1px solid',
    color: '#f5f4f0',
    padding: '8px 16px',
    borderRadius: '20px',
    fontFamily: 'Cinzel',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    outline: 'none',
  },
  spellMenu: {
    position: 'absolute',
    top: '45px',
    right: 0,
    width: '220px',
    background: '#1a1815',
    border: '1px solid rgba(243, 194, 60, 0.25)',
    borderRadius: '12px',
    padding: '8px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  spellMenuHeader: {
    fontFamily: 'Cinzel',
    fontSize: '0.75rem',
    color: '#aba296',
    padding: '6px 12px 2px 12px',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  spellMenuItem: {
    background: 'transparent',
    border: 'none',
    padding: '8px 12px',
    borderRadius: '8px',
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    textAlign: 'left',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    width: '100%',
    outline: 'none',
  },
  spellItemText: {
    display: 'flex',
    flexDirection: 'column',
  },
  spellName: {
    fontFamily: 'Cinzel',
    fontSize: '0.85rem',
    fontWeight: 'bold',
  },
  spellDesc: {
    fontFamily: 'Plus Jakarta Sans',
    fontSize: '0.7rem',
    color: '#aba296',
  },
  mobileActions: {
    display: 'none',
    alignItems: 'center',
    gap: '12px',
  },
  mobileMenuBtn: {
    background: 'transparent',
    border: 'none',
    color: '#f5f4f0',
    cursor: 'pointer',
  },
  mobileDrawer: {
    position: 'absolute',
    top: '100%',
    left: 0,
    width: '100%',
    background: '#0e0d0c',
    borderBottom: '1px solid rgba(243, 194, 60, 0.15)',
    display: 'flex',
    flexDirection: 'column',
    padding: '16px 24px',
    gap: '16px',
    boxShadow: '0 8px 16px rgba(0,0,0,0.6)',
  },
  mobileNavLink: {
    fontFamily: 'Plus Jakarta Sans',
    color: '#aba296',
    textDecoration: 'none',
    fontSize: '1.1rem',
    fontWeight: '500',
    padding: '8px 0',
    borderBottom: '1px solid rgba(255,255,255,0.03)',
  },
};

// Add CSS selectors dynamically for hover rules
const cssStyles = `
  nav a:hover {
    color: #f3c23c !important;
  }
  .spell-menu-item:hover {
    background-color: rgba(255, 255, 255, 0.03) !important;
  }
`;

// Append desktop styles
if (typeof document !== 'undefined') {
  const styleEl = document.createElement('style');
  styleEl.innerHTML = cssStyles;
  document.head.appendChild(styleEl);
}

export default Navbar;
