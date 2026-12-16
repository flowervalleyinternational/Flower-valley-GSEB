'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

const REVEAL_SELECTORS = [
  '.reveal-up',
  '.reveal-left',
  '.reveal-right',
  '.reveal-scale',
  '.reveal-fade',
  '.reveal-on-scroll',
  '.at-animation-image-style-1',
].join(', ');

export default function ScrollAnimator() {
  const pathname = usePathname();

  useEffect(() => {
    const revealed = new WeakSet<Element>();
    const observed = new WeakSet<Element>();
    const pendingTimers = new Set<number>();
    let rafId: number | null = null;
    let isDisposed = false;

    const markRevealed = (el: Element, delayMs = 0) => {
      if (revealed.has(el) || el.classList.contains('is-revealed')) {
        revealed.add(el);
        return;
      }
      revealed.add(el);

      if (delayMs > 0) {
        const timerId = window.setTimeout(() => {
          pendingTimers.delete(timerId);
          if (!isDisposed) {
            el.classList.add('is-revealed');
          }
        }, delayMs);
        pendingTimers.add(timerId);
      } else {
        el.classList.add('is-revealed');
      }
    };

    const supportsIO = 'IntersectionObserver' in window;

    const observer = supportsIO
      ? new IntersectionObserver(
          (entries, io) => {
            entries.forEach((entry) => {
              const rect = entry.boundingClientRect;
              const hasBox = rect.width > 0 || rect.height > 0;
              const isAboveOrInViewport = hasBox && rect.top < window.innerHeight;

              if (entry.isIntersecting || isAboveOrInViewport) {
                markRevealed(entry.target);
                io.unobserve(entry.target);
              }
            });
          },
          {
            root: null,
            rootMargin: '0px 0px 80px 0px',
            threshold: 0.01,
          }
        )
      : null;

    const processElement = (el: Element) => {
      if (revealed.has(el) || el.classList.contains('is-revealed')) {
        revealed.add(el);
        return;
      }

      if (!observer) {
        markRevealed(el);
        return;
      }

      const rect = el.getBoundingClientRect();
      const hasBox = rect.width > 0 || rect.height > 0;
      const inViewport = hasBox && rect.top < window.innerHeight && rect.bottom > 0;
      const alreadyScrolledPast = hasBox && rect.bottom <= 0;

      if (alreadyScrolledPast) {
        markRevealed(el);
        return;
      }

      if (inViewport) {
        // Stagger slightly for hero / initial above-the-fold elements
        markRevealed(el, 80);
        return;
      }

      if (!observed.has(el)) {
        observed.add(el);
        observer.observe(el);
      }
    };

    const scanAll = () => {
      if (isDisposed) return;
      document.querySelectorAll(REVEAL_SELECTORS).forEach(processElement);
    };

    const scheduleScan = () => {
      if (rafId !== null || isDisposed) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = null;
        scanAll();
      });
    };

    // Initial scan for elements already in the DOM
    scanAll();

    // Watch for elements mounted after Suspense / loading.tsx resolves on route changes
    const mutationObserver = new MutationObserver((mutations) => {
      let hasAddedNodes = false;
      for (const mutation of mutations) {
        for (const node of Array.from(mutation.addedNodes)) {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const el = node as Element;
            if (el.matches(REVEAL_SELECTORS)) {
              processElement(el);
              hasAddedNodes = true;
            }
            const nested = el.querySelectorAll(REVEAL_SELECTORS);
            if (nested.length > 0) {
              nested.forEach(processElement);
              hasAddedNodes = true;
            }
          }
        }
      }
      if (hasAddedNodes) {
        scheduleScan();
      }
    });

    if (document.body) {
      mutationObserver.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    // Defensive re-scans on scroll/resize/hashchange and post-navigation settle ticks
    window.addEventListener('scroll', scheduleScan, { passive: true });
    window.addEventListener('resize', scheduleScan, { passive: true });
    window.addEventListener('hashchange', scheduleScan);

    const settleTimer1 = window.setTimeout(scanAll, 150);
    const settleTimer2 = window.setTimeout(scanAll, 500);
    pendingTimers.add(settleTimer1);
    pendingTimers.add(settleTimer2);

    return () => {
      isDisposed = true;
      mutationObserver.disconnect();
      observer?.disconnect();
      window.removeEventListener('scroll', scheduleScan);
      window.removeEventListener('resize', scheduleScan);
      window.removeEventListener('hashchange', scheduleScan);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      pendingTimers.forEach((id) => window.clearTimeout(id));
      pendingTimers.clear();
    };
  }, [pathname]);

  return null;
}
