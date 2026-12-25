import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProductGalleryImage } from '../../data/productShowcases';
import './ProductLightbox.css';

interface ProductLightboxProps {
  images: ProductGalleryImage[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const ProductLightbox: React.FC<ProductLightboxProps> = ({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const isOpen = activeIndex !== null && images[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    const prevFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowRight' && images.length > 1) {
        e.preventDefault();
        onChangeIndex((activeIndex + 1) % images.length);
      } else if (e.key === 'ArrowLeft' && images.length > 1) {
        e.preventDefault();
        onChangeIndex((activeIndex - 1 + images.length) % images.length);
      } else if (e.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
      prevFocused?.focus?.();
    };
  }, [isOpen, activeIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const current = images[activeIndex];
  const canNavigate = images.length > 1;

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!canNavigate || touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 45) return;

    if (delta < 0) onChangeIndex((activeIndex + 1) % images.length);
    else onChangeIndex((activeIndex - 1 + images.length) % images.length);
  };

  const lightboxNode = (
    <div
      ref={dialogRef}
      className="ps-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${current.title} full-size gallery preview`}
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="ps-lightbox-topbar" onClick={(e) => e.stopPropagation()}>
        <span className="ps-lightbox-counter">
          {String(activeIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
        <button
          ref={closeBtnRef}
          type="button"
          className="ps-lightbox-close"
          onClick={onClose}
          aria-label="Close image preview"
        >
          <X size={20} strokeWidth={1.75} />
        </button>
      </div>

      <div className="ps-lightbox-stage" onClick={(e) => e.stopPropagation()}>
        {canNavigate && (
          <button
            type="button"
            className="ps-lightbox-nav ps-lightbox-prev"
            onClick={() => onChangeIndex((activeIndex - 1 + images.length) % images.length)}
            aria-label="Previous image"
          >
            <ChevronLeft size={24} strokeWidth={1.5} />
          </button>
        )}

        <figure className="ps-lightbox-figure">
          <img src={current.src} alt={current.alt} decoding="async" />
          <figcaption className="ps-lightbox-caption">
            <strong>{current.title}</strong>
            {current.caption && <span>{current.caption}</span>}
          </figcaption>
        </figure>

        {canNavigate && (
          <button
            type="button"
            className="ps-lightbox-nav ps-lightbox-next"
            onClick={() => onChangeIndex((activeIndex + 1) % images.length)}
            aria-label="Next image"
          >
            <ChevronRight size={24} strokeWidth={1.5} />
          </button>
        )}
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(lightboxNode, document.body)
    : lightboxNode;
};
