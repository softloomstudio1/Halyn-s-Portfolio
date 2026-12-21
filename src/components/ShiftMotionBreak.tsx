import { useEffect, useRef, useState } from 'react';
import { getOptimizedImageData } from './ResponsiveImage.tsx';

const VIDEO_SRC = '/assets/aistudio/SHIFT_Motion_Break_d2bd323a.mp4';
const POSTER_SRC = getOptimizedImageData(
  '/assets/aistudio/SHIFT_Motion_Break_poster.png'
).src;

export function ShiftMotionBreak() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video) return;

    video.muted = true;

    if (typeof IntersectionObserver === 'undefined') {
      void video.play().catch(() => {});
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(container);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="w-full aspect-[1920/600] overflow-hidden bg-[#2345F5] select-none"
    >
      {prefersReducedMotion ? (
        <img
          src={POSTER_SRC}
          alt="SHIFT — Modular Graphic Motion Break"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain block"
        />
      ) : (
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="SHIFT — Modular Graphic Motion Break"
          className="w-full h-full object-contain block pointer-events-none"
        />
      )}
    </div>
  );
}
