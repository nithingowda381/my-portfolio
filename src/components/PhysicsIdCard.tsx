import React, { useRef, useState, useEffect, useCallback } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolio';

export const PhysicsIdCard: React.FC = () => {
  const cardRef = useRef<HTMLDivElement>(null);

  // Physics state stored in refs for 60fps rAF loop without React re-render lag
  const physics = useRef({
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    angle: 0,
    vAngle: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    lastMouseX: 0,
    lastMouseY: 0,
    lastTime: performance.now(),
    hoverTiltX: 0,
    hoverTiltY: 0,
    targetTiltX: 0,
    targetTiltY: 0,
    isHovered: false,
  });

  // State for rendering transforms & UI feedback
  const [transform, setTransform] = useState({
    x: 0,
    y: 0,
    angle: 0,
    tiltX: 0,
    tiltY: 0,
  });
  const [isGrabbing, setIsGrabbing] = useState(false);

  // Physics constants
  const STIFFNESS = 0.045; // Spring return force
  const DAMPING = 0.88; // Friction / air resistance
  const ROT_STIFFNESS = 0.05; // Angular spring force
  const ROT_DAMPING = 0.86; // Angular damping

  // Animation frame loop
  useEffect(() => {
    let animId: number;

    const tick = (now: number) => {
      const p = physics.current;
      const dt = Math.min((now - p.lastTime) / 16.667, 2.0); // normalized to 60fps
      p.lastTime = now;

      if (!p.isDragging) {
        // --- 1. Position Spring Physics (Hooke's Law) ---
        const fx = -STIFFNESS * p.x;
        const fy = -STIFFNESS * p.y;

        p.vx = (p.vx + fx * dt) * Math.pow(DAMPING, dt);
        p.vy = (p.vy + fy * dt) * Math.pow(DAMPING, dt);

        p.x += p.vx * dt;
        p.y += p.vy * dt;

        // --- 2. Angular Pendulum Physics ---
        const torque = -ROT_STIFFNESS * p.angle + (p.x * 0.08);
        p.vAngle = (p.vAngle + torque * dt) * Math.pow(ROT_DAMPING, dt);
        p.angle += p.vAngle * dt;

        // --- 3. Ambient Micro-sway when resting ---
        if (Math.abs(p.x) < 0.2 && Math.abs(p.y) < 0.2 && !p.isHovered) {
          const ambient = Math.sin(now * 0.002) * 1.5;
          p.angle = ambient;
        }

        // --- 4. Hover Tilt Interpolation ---
        p.hoverTiltX += (p.targetTiltX - p.hoverTiltX) * 0.15 * dt;
        p.hoverTiltY += (p.targetTiltY - p.hoverTiltY) * 0.15 * dt;
      } else {
        // While dragging: tilt follows displacement and speed
        const targetAngle = Math.max(-40, Math.min(40, p.x * 0.18 + p.vx * 0.8));
        p.angle += (targetAngle - p.angle) * 0.3 * dt;
        p.hoverTiltX = 0;
        p.hoverTiltY = 0;
      }

      setTransform({
        x: p.x,
        y: p.y,
        angle: p.angle,
        tiltX: p.hoverTiltX,
        tiltY: p.hoverTiltY,
      });

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, []);

  // Drag interaction handlers
  const onStartDrag = (clientX: number, clientY: number) => {
    const p = physics.current;
    p.isDragging = true;
    p.dragStartX = clientX - p.x;
    p.dragStartY = clientY - p.y;
    p.lastMouseX = clientX;
    p.lastMouseY = clientY;
    p.vx = 0;
    p.vy = 0;
    p.vAngle = 0;
    setIsGrabbing(true);
  };

  const onMoveDrag = useCallback((clientX: number, clientY: number) => {
    const p = physics.current;
    if (p.isDragging) {
      const newX = clientX - p.dragStartX;
      const newY = Math.max(-30, clientY - p.dragStartY);

      p.vx = clientX - p.lastMouseX;
      p.vy = clientY - p.lastMouseY;
      p.lastMouseX = clientX;
      p.lastMouseY = clientY;

      const dist = Math.sqrt(newX * newX + newY * newY);
      const maxPull = 160;
      if (dist > maxPull) {
        const factor = maxPull / dist;
        p.x = newX * factor;
        p.y = newY * factor;
      } else {
        p.x = newX;
        p.y = newY;
      }
    } else if (p.isHovered && cardRef.current) {
      const rect = cardRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const deltaX = (clientX - centerX) / (rect.width / 2);
      const deltaY = (clientY - centerY) / (rect.height / 2);

      p.targetTiltX = -deltaY * 12;
      p.targetTiltY = deltaX * 14;
    }
  }, []);

  const onEndDrag = useCallback(() => {
    const p = physics.current;
    if (p.isDragging) {
      p.isDragging = false;
      p.vAngle = p.vx * 0.45;
      setIsGrabbing(false);
    }
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      onMoveDrag(e.clientX, e.clientY);
    };

    const handleMouseUp = () => {
      onEndDrag();
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (physics.current.isDragging && e.touches.length > 0) {
        e.preventDefault();
        onMoveDrag(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchEnd = () => {
      onEndDrag();
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onMoveDrag, onEndDrag]);

  const handleMouseEnter = () => {
    physics.current.isHovered = true;
  };

  const handleMouseLeave = () => {
    const p = physics.current;
    p.isHovered = false;
    p.targetTiltX = 0;
    p.targetTiltY = 0;
  };

  // SVG calculations for lanyard originating directly from header
  // Total lanyard height from header clamp to card clip is ~120px
  const startX = 140;
  const startY = 0;
  const cardCenterX = 140 + transform.x;
  const cardClipY = 115 + transform.y;

  return (
    <div
      className="relative w-full max-w-[260px] sm:max-w-[300px] mx-auto flex flex-col items-center select-none mt-8 lg:-mt-24"
      style={{ perspective: '1200px' }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* 1. Lanyard Originating Directly From The Header */}
      <div className="relative w-full h-[120px] pointer-events-none">
        
        {/* Header Clamp attached directly to the bottom border of header */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center">
          <div className="w-14 h-4 bg-[#121212] border-2 border-[#121212] rounded-b-sm shadow-[0_2px_0_#121212]" />
          <div className="w-4 h-4 rounded-full bg-[#FFE500] border-2 border-[#121212] -mt-1.5 z-30" />
        </div>

        {/* Dynamic Curved Lanyard Cord & Ribbon from Header */}
        <svg
          className="w-full h-full overflow-visible"
          viewBox="0 0 280 120"
          preserveAspectRatio="none"
        >
          {/* Black Outer Strap */}
          <path
            d={`M ${startX} ${startY + 8} Q ${startX + transform.x * 0.4} ${50 + transform.y * 0.5} ${cardCenterX} ${cardClipY}`}
            fill="none"
            stroke="#121212"
            strokeWidth="12"
            strokeLinecap="round"
          />
          {/* Yellow Center Stripe */}
          <path
            d={`M ${startX} ${startY + 8} Q ${startX + transform.x * 0.4} ${50 + transform.y * 0.5} ${cardCenterX} ${cardClipY}`}
            fill="none"
            stroke="#FFE500"
            strokeWidth="6"
            strokeDasharray="10 4"
            strokeLinecap="round"
          />
          {/* Swivel Metal Ring */}
          <circle
            cx={cardCenterX}
            cy={cardClipY - 6}
            r="7"
            fill="#F4F4F0"
            stroke="#121212"
            strokeWidth="3"
          />
          {/* Metal Clip attached through card punch hole */}
          <rect
            x={cardCenterX - 4}
            y={cardClipY - 3}
            width="8"
            height="14"
            rx="2"
            fill="#121212"
          />
        </svg>
      </div>

      {/* 2. Physical ID Card: Contains ONLY your photo with Neo-Brutalist Frame & Physics */}
      <div
        ref={cardRef}
        onMouseDown={(e) => {
          e.preventDefault();
          onStartDrag(e.clientX, e.clientY);
        }}
        onTouchStart={(e) => {
          if (e.touches.length > 0) {
            onStartDrag(e.touches[0].clientX, e.touches[0].clientY);
          }
        }}
        style={{
          transform: `translate3d(${transform.x}px, ${transform.y}px, 0px) rotateZ(${transform.angle}deg) rotateX(${transform.tiltX}deg) rotateY(${transform.tiltY}deg)`,
          transformOrigin: 'top center',
          cursor: isGrabbing ? 'grabbing' : 'grab',
          transition: isGrabbing ? 'none' : 'box-shadow 0.15s ease',
        }}
        className="relative w-[240px] sm:w-[260px] bg-white border-2 border-[#121212] rounded-[4px] shadow-[6px_6px_0px_#121212] overflow-hidden will-change-transform z-10"
      >
        {/* Top Punch Hole Slot for Lanyard Hook */}
        <div className="pt-2 pb-1.5 bg-[#FFFFFF] border-b-2 border-[#121212] flex items-center justify-center">
          <div className="w-9 h-2 rounded-full bg-[#121212] border border-[#FFE500]" />
        </div>

        {/* Photo Container: Pure Photo, No Text, No Badges */}
        <div className="p-2.5 bg-[#FFFFFF]">
          <div className="relative aspect-[4/5] w-full overflow-hidden border-2 border-[#121212] bg-[#F4F4F0]">
            <img
              src={PORTFOLIO_DATA.hero.photo}
              alt="Nithin Gowda M S"
              draggable={false}
              className="w-full h-full object-cover object-top pointer-events-none select-none"
            />
          </div>
        </div>

        {/* Plastic Lamination Reflection Sheen */}
        <div
          className="absolute inset-0 pointer-events-none opacity-25 mix-blend-overlay"
          style={{
            background: `linear-gradient(${115 + transform.tiltY * 3}deg, transparent 35%, rgba(255,255,255,0.9) 50%, transparent 65%)`,
          }}
        />
      </div>
    </div>
  );
};
