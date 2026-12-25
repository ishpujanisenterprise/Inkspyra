import React, { useState, useEffect } from 'react';
import { BUSINESS_PHONE_E164, BUSINESS_WHATSAPP_DIGITS } from '../utils/businessConstants';

interface WhatsAppContactProps {
  phoneNumber?: string;
}

const WhatsAppBrandLogo: React.FC = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className="whatsapp-logo-svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
    <path d="M12.004 2C6.486 2 2 6.486 2 12.004c0 1.894.525 3.667 1.438 5.182L2 22l4.949-1.404a9.95 9.95 0 0 0 5.055 1.412C17.522 22.008 22 17.522 22 12.004 22 6.486 17.522 2 12.004 2zm0 18.234a8.2 8.2 0 0 1-4.185-1.147l-.3-.178-3.071.871.883-2.992-.195-.308a8.21 8.21 0 0 1-1.262-4.476c0-4.539 3.693-8.23 8.23-8.23 4.539 0 8.23 3.691 8.23 8.23 0 4.537-3.691 8.23-8.23 8.23z" />
  </svg>
);

export const WhatsAppContact: React.FC<WhatsAppContactProps> = React.memo(({
  phoneNumber = BUSINESS_PHONE_E164,
}) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const syncVisibility = () => {
      ticking = false;
      const next = window.scrollY > 300;
      setIsVisible((prev) => (prev === next ? prev : next));
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(syncVisibility);
      }
    };

    syncVisibility();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const cleanNumber = phoneNumber.replace(/[^0-9]/g, '') || BUSINESS_WHATSAPP_DIGITS;
  if (!isVisible) return null;

  const whatsappUrl = `https://wa.me/${cleanNumber}`;

  return (
    <aside className="whatsapp-floating-wrap" aria-label="WhatsApp Quick Contact">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
        aria-label="Chat with Inkspyra Industries on WhatsApp"
        id="floating-whatsapp-btn"
      >
        <WhatsAppBrandLogo />
        <span className="whatsapp-tooltip">Chat with B2B Desk</span>
      </a>
    </aside>
  );
});
