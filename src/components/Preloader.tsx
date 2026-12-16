'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

interface PreloaderProps {
  /** Keep the preloader visible indefinitely (used by Next.js loading.tsx). */
  persistent?: boolean;
}

const MIN_INITIAL_MS = 400;
const ROUTE_TRANSITION_MS = 320;
const FADE_DURATION_MS = 450;
const MAX_WAIT_MS = 2500;

export default function Preloader({ persistent = false }: PreloaderProps) {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  const isFirstRender = useRef(true);
  const minTimerRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<number | null>(null);
  const safetyTimerRef = useRef<number | null>(null);

  const clearTimers = () => {
    if (minTimerRef.current !== null) {
      window.clearTimeout(minTimerRef.current);
      minTimerRef.current = null;
    }
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (persistent) {
      setIsVisible(true);
      setIsFading(false);
      return;
    }

    clearTimers();

    const startFadeOut = () => {
      setIsFading(true);
      fadeTimerRef.current = window.setTimeout(() => {
        setIsVisible(false);
      }, FADE_DURATION_MS);
    };

    if (isFirstRender.current) {
      isFirstRender.current = false;

      let pageLoaded = document.readyState === 'complete';
      let minElapsed = false;

      const tryDismiss = () => {
        if (pageLoaded && minElapsed) {
          clearTimers();
          startFadeOut();
        }
      };

      const onWindowLoad = () => {
        pageLoaded = true;
        tryDismiss();
      };

      if (!pageLoaded) {
        window.addEventListener('load', onWindowLoad, { once: true });
      }

      minTimerRef.current = window.setTimeout(() => {
        minElapsed = true;
        tryDismiss();
      }, MIN_INITIAL_MS);

      safetyTimerRef.current = window.setTimeout(() => {
        clearTimers();
        startFadeOut();
      }, MAX_WAIT_MS);

      return () => {
        window.removeEventListener('load', onWindowLoad);
        clearTimers();
      };
    }

    // Route change transition
    setIsVisible(true);
    setIsFading(false);

    minTimerRef.current = window.setTimeout(() => {
      startFadeOut();
    }, ROUTE_TRANSITION_MS);

    return () => {
      clearTimers();
    };
  }, [pathname, persistent]);

  if (!isVisible) return null;

  return (
    <div
      className={`theme-preloader${isFading ? ' is-fading' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="loading-container">
        <div className="loading" />
        <div className="loading-icon">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/img_0_Preloader.png"
            alt="Flower Valley International School"
            width={66}
            height={66}
            loading="eager"
            decoding="sync"
          />
        </div>
      </div>
    </div>
  );
}
