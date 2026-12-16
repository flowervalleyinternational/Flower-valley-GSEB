'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'fvis_admission_popup_dismissed';

export default function AdmissionPopupModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore storage access errors in private browsing
    }

    const timer = window.setTimeout(() => {
      setIsOpen(true);
    }, 650);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {
      // Ignore storage access errors
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fvis-admission-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Admission Open 2026-27 Announcement"
      onClick={handleClose}
    >
      <div className="fvis-admission-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="fvis-admission-modal-close"
          aria-label="Close admission announcement"
          onClick={handleClose}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <Link href="/contact-us" onClick={handleClose}>
          <img
            src="/images/admission-open-popup.jpg"
            alt="Flower Valley International School Admissions Open 2026-27"
            className="fvis-admission-modal-img"
            width={800}
            height={800}
          />
        </Link>
      </div>
    </div>
  );
}
