import React, { useEffect, useRef } from 'react';

interface LiveAnimatedRoadProps {
  className?: string;
  variant?: 'banner' | 'hero' | 'fullscreen' | 'card' | 'subtle' | 'compact' | 'extended';
  speed?: 'cruising' | 'fast' | 'warp' | 'slow';
  showHorizonGlow?: boolean;
  showSidePillars?: boolean;
  opacity?: number;
  height?: string | number;
}

export const LiveAnimatedRoad: React.FC<LiveAnimatedRoadProps> = ({
  className = '',
  variant = 'hero',
  speed = 'cruising',
  showHorizonGlow = true,
  opacity = 1,
  height
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Unified global cycle duration in milliseconds for calm, synchronized cruising
  const getCycleDuration = () => {
    switch (speed) {
      case 'slow':
        return 6000;
      case 'fast':
        return 2300;
      case 'warp':
        return 1300;
      case 'cruising':
      default:
        return 3700; // 30% slower than previous (2600ms / 0.70 ≈ 3700ms)
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    const cycleDuration = getCycleDuration();
    let currentWidth = 0;
    let currentHeight = 0;

    const handleResize = () => {
      const rect = container.getBoundingClientRect();
      const width = Math.max(10, rect.width);
      const height = Math.max(10, rect.height);
      currentWidth = width;
      currentHeight = height;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    handleResize();

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    const render = (time: number) => {
      if (currentWidth === 0 || currentHeight === 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const width = currentWidth;
      const height = currentHeight;

      ctx.clearRect(0, 0, width, height);

      // Global deterministic timestamp synchronization: all sections animate in identical phase
      const offset = (time % cycleDuration) / cycleDuration;

      // 3D Perspective Geometry Setup
      const vpX = width / 2;
      const vpY = 0; // Vanishing point at top center apex

      // Road width spans outward at bottom
      const roadBottomWidth = variant === 'banner' ? Math.min(width * 0.7, 850) : Math.min(width * 0.85, 1100);
      const leftBottomX = vpX - roadBottomWidth / 2;
      const rightBottomX = vpX + roadBottomWidth / 2;
      const bottomY = height;

      // 1. Horizon Apex Aura & Glow (Top center)
      if (showHorizonGlow) {
        const apexRadius = Math.min(width * 0.45, 500);
        const glowGrad = ctx.createRadialGradient(vpX, vpY, 0, vpX, vpY, apexRadius);
        glowGrad.addColorStop(0, 'rgba(239, 68, 68, 0.45)');
        glowGrad.addColorStop(0.2, 'rgba(220, 38, 38, 0.22)');
        glowGrad.addColorStop(0.55, 'rgba(185, 28, 28, 0.06)');
        glowGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(vpX, vpY, apexRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Outer Asphalt Silhouette (Triangular 3D perspective surface)
      const outerGrad = ctx.createLinearGradient(vpX, vpY, vpX, bottomY);
      outerGrad.addColorStop(0, 'rgba(239, 68, 68, 0.08)');
      outerGrad.addColorStop(0.25, 'rgba(28, 8, 8, 0.45)');
      outerGrad.addColorStop(0.7, 'rgba(18, 5, 5, 0.65)');
      outerGrad.addColorStop(1, 'rgba(10, 2, 2, 0.85)');

      ctx.beginPath();
      ctx.moveTo(vpX, vpY);
      ctx.lineTo(rightBottomX, bottomY);
      ctx.lineTo(leftBottomX, bottomY);
      ctx.closePath();
      ctx.fillStyle = outerGrad;
      ctx.fill();

      // 3. Inner Dark Highway Core
      const innerRoadWidth = roadBottomWidth * 0.5;
      const leftInnerX = vpX - innerRoadWidth / 2;
      const rightInnerX = vpX + innerRoadWidth / 2;

      const innerGrad = ctx.createLinearGradient(vpX, vpY, vpX, bottomY);
      innerGrad.addColorStop(0, 'rgba(20, 5, 5, 0.35)');
      innerGrad.addColorStop(0.4, 'rgba(14, 3, 3, 0.6)');
      innerGrad.addColorStop(1, 'rgba(8, 2, 2, 0.8)');

      ctx.beginPath();
      ctx.moveTo(vpX, vpY);
      ctx.lineTo(rightInnerX, bottomY);
      ctx.lineTo(leftInnerX, bottomY);
      ctx.closePath();
      ctx.fillStyle = innerGrad;
      ctx.fill();

      // 4. Perspective Lateral Road Markers / Side Guidelines
      const drawPerspectiveGuide = (factor: number, strokeColor: string, lineWidth: number, blur: number) => {
        const leftX = vpX - (roadBottomWidth * factor) / 2;
        const rightX = vpX + (roadBottomWidth * factor) / 2;

        ctx.save();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
        if (blur > 0) {
          ctx.shadowColor = 'rgba(239, 68, 68, 0.8)';
          ctx.shadowBlur = blur;
        }

        // Left line
        ctx.beginPath();
        ctx.moveTo(vpX, vpY);
        ctx.lineTo(leftX, bottomY);
        ctx.stroke();

        // Right line
        ctx.beginPath();
        ctx.moveTo(vpX, vpY);
        ctx.lineTo(rightX, bottomY);
        ctx.stroke();
        ctx.restore();
      };

      // Inner lane separators
      drawPerspectiveGuide(0.25, 'rgba(239, 68, 68, 0.25)', 1, 3);
      // Secondary boundaries
      drawPerspectiveGuide(0.5, 'rgba(239, 68, 68, 0.4)', 1.2, 5);
      // Outer Main Laser Borders (Vibrant & Glowing)
      drawPerspectiveGuide(1.0, 'rgba(239, 68, 68, 0.85)', 2, 10);

      // 5. Center Dashed Neon Crimson Lane Capsules (Fixed count for identical physical velocity)
      const numDashes = 14;
      for (let i = 0; i < numDashes; i++) {
        const rawT = (i / numDashes + offset) % 1;
        // Exponential perspective curve for realistic acceleration into foreground
        const t = Math.pow(rawT, 2.1);

        const centerY = vpY + (bottomY - vpY) * t;
        
        // Scale dash dimensions with 3D depth
        const dashWidth = Math.max(3, 3.5 + t * 11);
        const dashHeight = Math.max(8, 8 + t * 36);
        const dashX = vpX - dashWidth / 2;
        const dashY = centerY - dashHeight / 2;
        const cornerRadius = Math.min(dashWidth / 2, 5);

        if (dashY + dashHeight < vpY || dashY > bottomY) continue;

        // Dynamic luminance ramp from horizon to foreground
        const alpha = Math.min(0.95, Math.max(0.15, t * 1.1));

        ctx.save();
        ctx.beginPath();
        if (typeof ctx.roundRect === 'function') {
          ctx.roundRect(dashX, dashY, dashWidth, dashHeight, cornerRadius);
        } else {
          ctx.rect(dashX, dashY, dashWidth, dashHeight);
        }

        ctx.fillStyle = `rgba(239, 68, 68, ${alpha})`;
        ctx.shadowColor = 'rgba(239, 68, 68, 0.9)';
        ctx.shadowBlur = Math.max(4, t * 14);
        ctx.fill();
        ctx.restore();
      }

      // 6. Left & Right Synchronized Speed Streaks along outer shoulders (Fixed count)
      const numSpeedStreaks = 10;
      for (let j = 0; j < numSpeedStreaks; j++) {
        const rawT = (j / numSpeedStreaks + (offset * 1.2)) % 1;
        const t = Math.pow(rawT, 2.2);
        const currentY = vpY + (bottomY - vpY) * t;
        const currentW = roadBottomWidth * t;

        const leftX = vpX - currentW / 2;
        const rightX = vpX + currentW / 2;
        const streakAlpha = Math.min(0.8, Math.max(0.1, t * 0.9));
        const streakLen = 4 + t * 18;

        ctx.save();
        ctx.strokeStyle = `rgba(255, 68, 68, ${streakAlpha})`;
        ctx.lineWidth = Math.max(1.5, t * 3.5);
        ctx.shadowColor = 'rgba(239, 68, 68, 0.8)';
        ctx.shadowBlur = 6;

        // Left shoulder streak
        ctx.beginPath();
        ctx.moveTo(leftX, currentY - streakLen / 2);
        ctx.lineTo(leftX, currentY + streakLen / 2);
        ctx.stroke();

        // Right shoulder streak
        ctx.beginPath();
        ctx.moveTo(rightX, currentY - streakLen / 2);
        ctx.lineTo(rightX, currentY + streakLen / 2);
        ctx.stroke();
        ctx.restore();
      }

      // 7. Top Vanishing Point Bright Apex Star
      ctx.save();
      ctx.beginPath();
      ctx.arc(vpX, vpY, 3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.shadowColor = 'rgba(239, 68, 68, 1)';
      ctx.shadowBlur = 12;
      ctx.fill();
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, [speed, variant, showHorizonGlow]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden pointer-events-none select-none ${className}`}
      style={{
        opacity,
        height: height || (variant === 'banner' ? '100%' : undefined)
      }}
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
    </div>
  );
};

