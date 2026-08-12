import React, { useRef, useEffect, useState } from 'react';

interface MarqueeProps {
  children: React.ReactNode;
  speed?: number; // pixels per second
  className?: string;
  pauseOnHover?: boolean;
}

export default function Marquee({
  children,
  speed = 35,
  className = '',
  pauseOnHover = true
}: MarqueeProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const animationFrameId = useRef<number | null>(null);
  const offsetRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    let active = true;

    const animate = (now: number) => {
      if (!active) return;

      if (lastTimeRef.current !== null) {
        const delta = Math.min((now - lastTimeRef.current) / 1000, 0.1); // Cap delta to avoid jumps on tab switch
        if (!isHovered) {
          offsetRef.current -= speed * delta;

          if (contentRef.current) {
            const halfWidth = contentRef.current.scrollWidth / 2;
            if (halfWidth > 0 && Math.abs(offsetRef.current) >= halfWidth) {
              offsetRef.current %= halfWidth;
            }
            contentRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
          }
        }
      }

      lastTimeRef.current = now;
      animationFrameId.current = requestAnimationFrame(animate);
    };

    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      active = false;
      if (animationFrameId.current !== null) {
        cancelAnimationFrame(animationFrameId.current);
      }
      lastTimeRef.current = null;
    };
  }, [speed, isHovered]);

  return (
    <div
      ref={containerRef}
      className={`overflow-hidden select-none w-full ${className}`}
      onMouseEnter={() => pauseOnHover && setIsHovered(true)}
      onMouseLeave={() => pauseOnHover && setIsHovered(false)}
    >
      <div
        ref={contentRef}
        className="flex whitespace-nowrap will-change-transform"
        style={{ transform: `translate3d(0px, 0, 0)` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center">{children}</div>
      </div>
    </div>
  );
}
