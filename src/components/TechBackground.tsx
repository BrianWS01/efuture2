import { useEffect, useRef, useState } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Point {
  x: number;
  y: number;
}

interface Trace {
  points: Point[];
  pulses: number[];      // Current progress of active pulses (0 to 1)
  pulseSpeeds: number[]; // Speed of each pulse
  isActive: boolean;     // Highlighted by mouse proximity
}

interface TechBackgroundProps {
  currentPage?: string;
}

export default function TechBackground({ currentPage = 'home' }: TechBackgroundProps) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const isDarkRef = useRef(isDark);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isHeroVisible, setIsHeroVisible] = useState(currentPage === 'home' && typeof window !== 'undefined' && window.scrollY < 600);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      if (currentPage === 'home') {
        const heroHeight = window.innerHeight * 0.85;
        setIsHeroVisible(window.scrollY < heroHeight);
      } else {
        setIsHeroVisible(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentPage]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let traces: Trace[] = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = {
      x: null as number | null,
      y: null as number | null,
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initTraces();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Get point on a multi-segment line based on progress (0 to 1)
    const getPointOnPath = (points: Point[], progress: number): Point => {
      if (points.length < 2) return points[0] || { x: 0, y: 0 };
      
      const numSegments = points.length - 1;
      const targetSegment = Math.floor(progress * numSegments);
      const segmentProgress = (progress * numSegments) % 1;
      
      const start = points[Math.min(targetSegment, numSegments - 1)];
      const end = points[Math.min(targetSegment + 1, numSegments)];
      
      return {
        x: start.x + (end.x - start.x) * segmentProgress,
        y: start.y + (end.y - start.y) * segmentProgress,
      };
    };

    // Initialize geometric PCB circuit energy paths
    const initTraces = () => {
      traces = [];
      const numTraces = Math.min(35, Math.floor(width / 40));

      for (let i = 0; i < numTraces; i++) {
        const points: Point[] = [];
        
        let currentX = Math.random() * width;
        let currentY = Math.random() * height;
        points.push({ x: currentX, y: currentY });

        const segments = Math.floor(Math.random() * 4) + 3;
        let isHorizontal = Math.random() > 0.5;

        for (let s = 0; s < segments; s++) {
          const length = Math.random() * 140 + 60;
          const direction = Math.random() > 0.5 ? 1 : -1;

          if (isHorizontal) {
            currentX += length * direction;
          } else {
            currentX += length * direction * 0.707;
            currentY += length * direction * 0.707;
          }

          currentX = Math.max(20, Math.min(width - 20, currentX));
          currentY = Math.max(20, Math.min(height - 20, currentY));
          
          points.push({ x: currentX, y: currentY });
          isHorizontal = !isHorizontal;
        }

        const pulses: number[] = [];
        const pulseSpeeds: number[] = [];
        const numPulses = Math.floor(Math.random() * 2) + 1;

        for (let p = 0; p < numPulses; p++) {
          pulses.push(Math.random() * -1.5);
          pulseSpeeds.push(Math.random() * 0.003 + 0.002);
        }

        traces.push({
          points,
          pulses,
          pulseSpeeds,
          isActive: false,
        });
      }
    };

    // Draw and animate energy circuit paths & pulsing light nodes
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      const isCurrentlyDark = isDarkRef.current;

      traces.forEach((trace) => {
        let nearestToMouse = false;
        if (mouse.x !== null && mouse.y !== null) {
          const startPt = trace.points[0];
          const dx = mouse.x - startPt.x;
          const dy = mouse.y - startPt.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            nearestToMouse = true;
          }
        }
        trace.isActive = nearestToMouse;

        // 1. Draw circuit trace line
        ctx.beginPath();
        ctx.moveTo(trace.points[0].x, trace.points[0].y);
        for (let k = 1; k < trace.points.length; k++) {
          ctx.lineTo(trace.points[k].x, trace.points[k].y);
        }
        
        const lineActiveColor = isCurrentlyDark ? 'rgba(52, 211, 153, 0.4)' : 'rgba(16, 185, 129, 0.45)';
        const lineDefaultColor = isCurrentlyDark ? 'rgba(52, 211, 153, 0.08)' : 'rgba(16, 185, 129, 0.12)';
        
        ctx.strokeStyle = trace.isActive ? lineActiveColor : lineDefaultColor;
        ctx.lineWidth = trace.isActive ? 2 : 1.2;
        ctx.stroke();

        // 2. Draw connector node pads
        trace.points.forEach((pt, index) => {
          ctx.beginPath();
          if (index === 0) {
            ctx.arc(pt.x, pt.y, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = trace.isActive 
              ? (isCurrentlyDark ? 'rgba(52, 211, 153, 0.8)' : 'rgba(16, 185, 129, 0.8)') 
              : (isCurrentlyDark ? 'rgba(52, 211, 153, 0.2)' : 'rgba(16, 185, 129, 0.25)');
            ctx.fill();
          } else if (index === trace.points.length - 1) {
            ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
            ctx.strokeStyle = trace.isActive 
              ? (isCurrentlyDark ? 'rgba(34, 211, 238, 0.8)' : 'rgba(6, 182, 212, 0.8)') 
              : (isCurrentlyDark ? 'rgba(34, 211, 238, 0.2)' : 'rgba(6, 182, 212, 0.25)');
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        });

        // 3. Draw animated energy current pulse nodes
        trace.pulses.forEach((pulseProgress, pIdx) => {
          let newProgress = pulseProgress + trace.pulseSpeeds[pIdx];

          if (trace.isActive) {
            newProgress += 0.0015;
          }

          if (newProgress >= 1) {
            newProgress = -Math.random() * 1.5;
          }
          trace.pulses[pIdx] = newProgress;

          if (newProgress > 0) {
            const currentPos = getPointOnPath(trace.points, newProgress);

            const gradient = ctx.createRadialGradient(
              currentPos.x,
              currentPos.y,
              1,
              currentPos.x,
              currentPos.y,
              9
            );
            
            const haloColor0 = isCurrentlyDark ? 'rgba(52, 211, 153, 0.95)' : 'rgba(16, 185, 129, 0.9)';
            const haloColor1 = isCurrentlyDark ? 'rgba(34, 211, 238, 0.45)' : 'rgba(6, 182, 212, 0.45)';
            const haloColor2 = isCurrentlyDark ? 'rgba(52, 211, 153, 0.0)' : 'rgba(16, 185, 129, 0.0)';

            gradient.addColorStop(0, haloColor0);
            gradient.addColorStop(0.3, haloColor1);
            gradient.addColorStop(1, haloColor2);

            ctx.beginPath();
            ctx.arc(currentPos.x, currentPos.y, 9, 0, Math.PI * 2);
            ctx.fillStyle = gradient;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(currentPos.x, currentPos.y, 2.5, 0, Math.PI * 2);
            ctx.fillStyle = isCurrentlyDark ? '#ffffff' : '#047857';
            ctx.fill();
          }
        });
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    initTraces();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 w-full h-full pointer-events-none z-0 transition-opacity duration-500 ${
        isHeroVisible ? 'opacity-0' : 'opacity-60'
      }`}
    />
  );
}
