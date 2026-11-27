'use client';

import { useEffect, useRef, useState } from 'react';

export interface HeroVideoProps {
  hasMp4: boolean;
  hasWebm: boolean;
  hasPoster: boolean;
  mp4Url?: string;
}

interface NetworkInformationLike {
  saveData?: boolean;
  effectiveType?: string;
}

type NavigatorWithConnection = Navigator & {
  connection?: NetworkInformationLike;
  mozConnection?: NetworkInformationLike;
  webkitConnection?: NetworkInformationLike;
};

function isConstrainedConnection(): boolean {
  const nav = navigator as NavigatorWithConnection;
  const conn = nav.connection ?? nav.mozConnection ?? nav.webkitConnection;
  if (!conn) return false;
  if (conn.saveData) return true;
  return conn.effectiveType === 'slow-2g' || conn.effectiveType === '2g';
}

export function HeroVideo({ hasMp4, hasWebm, hasPoster, mp4Url }: HeroVideoProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      if (reduced && videoRef.current) {
        videoRef.current.pause();
      }
      setShouldLoadVideo(
        (hasMp4 || hasWebm) && !reduced && !isConstrainedConnection()
      );
    };

    updatePreference();
    mediaQuery.addEventListener('change', updatePreference);
    return () => mediaQuery.removeEventListener('change', updatePreference);
  }, [hasMp4, hasWebm]);

  useEffect(() => {
    const container = containerRef.current;
    const video = videoRef.current;
    if (!container || !video || !shouldLoadVideo || videoFailed) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !videoRef.current) return;

        if (entry.isIntersecting && !prefersReducedMotion) {
          videoRef.current.play().catch(() => {});
        } else {
          videoRef.current.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [shouldLoadVideo, prefersReducedMotion, videoFailed]);

  const showVideoElement =
    (hasMp4 || hasWebm) && shouldLoadVideo && !videoFailed;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      style={{
        backgroundImage:
          'linear-gradient(135deg, var(--color-green) 0%, var(--color-ink) 100%)',
      }}
    >
      {showVideoElement && (
        <video
          ref={videoRef}
          autoPlay={!prefersReducedMotion}
          muted
          loop
          playsInline
          preload="metadata"
          poster={hasPoster ? '/video/hero-poster.jpg' : undefined}
          onError={() => setVideoFailed(true)}
          className="h-full w-full object-cover"
        >
          {hasWebm && <source src="/video/hero.webm" type="video/webm" />}
          {hasMp4 && (
            <source
              src={mp4Url ?? '/video/hero.mp4'}
              type="video/mp4"
              onError={() => setVideoFailed(true)}
            />
          )}
        </video>
      )}

      {!showVideoElement && hasPoster && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src="/video/hero-poster.jpg"
          alt=""
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      )}

      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(180deg, rgba(28, 27, 25, 0.72), rgba(28, 27, 25, 0.45) 45%, rgba(28, 27, 25, 0.88))',
        }}
      />
    </div>
  );
}
