'use client';

import React, { useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
}

const ParticleBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particlesArray: Particle[] = [];

    // Define the area where text is, to keep particles away
    const repelZone = {
      x: 0,
      y: 0,
      width: 0,
      height: 0,
      radius: 0
    };

    const setupCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      // Center the repel zone, make it roughly the size of the text content area
      repelZone.width = canvas.width * 0.5; // 50% of screen width
      repelZone.height = canvas.height * 0.5; // 50% of screen height
      repelZone.x = (canvas.width - repelZone.width) / 2;
      repelZone.y = (canvas.height - repelZone.height) / 2;
      repelZone.radius = Math.max(repelZone.width, repelZone.height) / 2;
    };

    const createParticle = (): Particle => {
      const size = Math.random() * 1.5 + 0.5;
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const speedX = Math.random() * 0.2 - 0.1;
      const speedY = Math.random() * 0.2 - 0.1;
      const color = `rgba(103, 232, 249, ${Math.random() * 0.6 + 0.2})`; // Cyan with random opacity
      return { x, y, size, speedX, speedY, color };
    };

    const init = () => {
      particlesArray = [];
      const numberOfParticles = (canvas.width * canvas.height) / 12000;
      for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(createParticle());
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particlesArray.length; i++) {
        const p = particlesArray[i];
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.x > canvas.width || p.x < 0) p.speedX *= -1;
        if (p.y > canvas.height || p.y < 0) p.speedY *= -1;
        
        // Interaction with mouse
        if (mouse.current.x && mouse.current.y) {
          const dx = mouse.current.x - p.x;
          const dy = mouse.current.y - p.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 120) {
            p.x -= dx / 15;
            p.y -= dy / 15;
          }
        }
        
        // Repel from center text area
        const dxZone = (repelZone.x + repelZone.width / 2) - p.x;
        const dyZone = (repelZone.y + repelZone.height / 2) - p.y;
        const distanceZone = Math.sqrt(dxZone*dxZone + dyZone*dyZone);
        
        if (distanceZone < repelZone.radius) {
          const force = (repelZone.radius - distanceZone) / repelZone.radius;
          p.x -= (dxZone / distanceZone) * force * 0.5;
          p.y -= (dyZone / distanceZone) * force * 0.5;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      setupCanvas();
      init();
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.current.x = event.x;
      mouse.current.y = event.y;
    };
    
    const handleMouseOut = () => {
      mouse.current.x = null;
      mouse.current.y = null;
    }

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);

    setupCanvas();
    init();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={cn('fixed top-0 left-0 w-full h-full z-0 pointer-events-none opacity-70')}
    />
  );
};

export default ParticleBackground;
