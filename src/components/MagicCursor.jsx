import React, { useEffect, useRef } from 'react';

const MagicCursor = ({ activeSpell = 'none' }) => {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0, lastX: 0, lastY: 0, isMoving: false });
  const particlesRef = useRef([]);

  useEffect(() => {
    // Disable custom cursor on mobile devices for performance
    if (window.innerWidth < 768) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Mouse movement listener
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      mouseRef.current.lastX = mouseRef.current.x;
      mouseRef.current.lastY = mouseRef.current.y;
      mouseRef.current.x = clientX;
      mouseRef.current.y = clientY;
      mouseRef.current.isMoving = true;

      // Update CSS variables for Lumos flashlight
      document.documentElement.style.setProperty('--mouse-x', `${clientX}px`);
      document.documentElement.style.setProperty('--mouse-y', `${clientY}px`);

      // Spawn particles on move
      if (activeSpell !== 'none') {
        const speed = Math.hypot(clientX - mouseRef.current.lastX, clientY - mouseRef.current.lastY);
        const spawnCount = Math.min(Math.floor(speed / 2) + 1, 5);
        for (let i = 0; i < spawnCount; i++) {
          createParticle(clientX, clientY, activeSpell);
        }
      } else {
        // Standard sparks for 'none' spell
        createParticle(clientX, clientY, 'none');
      }
    };

    // Mouse click listener (spawns more intense sparks)
    const handleMouseDown = (e) => {
      const { clientX, clientY } = e;
      const count = activeSpell === 'incendio' ? 30 : 15;
      for (let i = 0; i < count; i++) {
        createParticle(clientX, clientY, activeSpell === 'none' ? 'click' : activeSpell, true);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);

    // Particle generator helper
    const createParticle = (x, y, spellType, isClick = false) => {
      const angle = Math.random() * Math.PI * 2;
      let speed = isClick ? Math.random() * 4 + 2 : Math.random() * 1.5 + 0.5;
      let size = Math.random() * 3 + 1;
      let life = Math.random() * 30 + 20;
      let color = '';
      let vyMultiplier = 1;

      if (spellType === 'lumos') {
        // Glowing gold/white sparks
        color = `hsla(${Math.random() * 15 + 45}, 100%, ${Math.random() * 20 + 80}%, ${Math.random() * 0.7 + 0.3})`;
        size = Math.random() * 2 + 1;
        life = Math.random() * 20 + 10;
      } else if (spellType === 'patronus') {
        // Silver-blue smoke particles
        color = `hsla(${Math.random() * 30 + 185}, 80%, ${Math.random() * 20 + 75}%, ${Math.random() * 0.4 + 0.15})`;
        size = Math.random() * 10 + 5; // larger mist
        life = Math.random() * 40 + 30;
        speed = Math.random() * 1 + 0.2;
        vyMultiplier = -0.5; // floats slightly upwards
      } else if (spellType === 'incendio') {
        // Red, amber, orange sparks
        color = `hsla(${Math.random() * 40}, 100%, ${Math.random() * 30 + 50}%, ${Math.random() * 0.8 + 0.2})`;
        size = Math.random() * 4 + 1.5;
        life = Math.random() * 35 + 15;
        vyMultiplier = -1.2; // rises faster like embers
      } else {
        // Standard gold sparks for 'none'
        color = `hsla(${Math.random() * 15 + 43}, 90%, ${Math.random() * 20 + 60}%, ${Math.random() * 0.6 + 0.2})`;
        size = Math.random() * 2.5 + 0.8;
      }

      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: (Math.sin(angle) * speed) + (spellType !== 'none' ? vyMultiplier * 0.4 : 0),
        size,
        color,
        life,
        maxLife: life,
        spellType,
      });
    };

    // Render loop
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const particles = particlesRef.current;
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life--;

        // Update positions
        p.x += p.vx;
        p.y += p.vy;

        // Apply slight resistance or float
        if (p.spellType === 'patronus') {
          p.vx += (Math.random() - 0.5) * 0.05;
          p.vy -= 0.02; // float up
          p.size += 0.1; // expand smoke
        } else if (p.spellType === 'incendio') {
          p.vy -= 0.05; // ember rise
          p.vx *= 0.98;
        } else {
          p.vy += 0.03; // gravity for sparks
        }

        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        // Draw particle
        ctx.beginPath();
        const opacity = p.life / p.maxLife;
        ctx.globalAlpha = opacity;
        ctx.fillStyle = p.color;

        if (p.spellType === 'patronus') {
          // Blur effect for smoke
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(170, 224, 245, 0.4)';
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        } else {
          ctx.shadowBlur = p.spellType === 'lumos' ? 8 : 4;
          ctx.shadowColor = p.color;
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.shadowBlur = 0; // reset
      }

      ctx.globalAlpha = 1;
      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeSpell]);

  if (window.innerWidth < 768) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 10000,
        }}
      />
      {activeSpell === 'lumos' && <div className="lumos-flashlight" />}
    </>
  );
};

export default MagicCursor;
