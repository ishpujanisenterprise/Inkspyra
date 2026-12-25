import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Layers, Package, Pause, Play } from 'lucide-react';

interface ManufacturingCapabilitiesProps {
  onBookOrder?: () => void;
}

export const ManufacturingCapabilities: React.FC<ManufacturingCapabilitiesProps> = React.memo(({
  onBookOrder,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [isPausedByUser, setIsPausedByUser] = useState(false);

  // Lazy-attach video src only when approaching the viewport to avoid eager early download
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === 'undefined') {
      setIsNearViewport(true);
      return;
    }

    const preloadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNearViewport(true);
          preloadObserver.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );

    preloadObserver.observe(section);
    return () => preloadObserver.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section || !isNearViewport) return;

    video.muted = true;

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isPausedByUser) {
          video.play().catch(() => { });
        } else if (!entry.isIntersecting) {
          video.pause();
        }
      },
      { threshold: 0.15 }
    );

    playObserver.observe(section);
    return () => playObserver.disconnect();
  }, [isNearViewport, isPausedByUser]);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      setIsPausedByUser(false);
      video.play().catch(() => { });
    } else {
      setIsPausedByUser(true);
      video.pause();
    }
  };

  const PencilIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#F4E5CA"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
      <path d="M15 5l4 4" />
    </svg>
  );

  const LaserBurstIcon = () => (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#F4E5CA"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
    </svg>
  );

  return (
    <section ref={sectionRef} className="mfg-section" id="manufacturing">
      <div className="container mfg-container">
        <div className="mfg-split-card">
          <div className="mfg-video-panel">
            <video
              ref={videoRef}
              src={isNearViewport ? '/videos/manufacturing-process.mp4' : undefined}
              poster="/images/proc-laser.webp"
              muted
              loop
              playsInline
              preload="none"
              className="mfg-video-element"
              aria-label="Inkspyra in-house manufacturing process video"
            />
            <button
              type="button"
              className="mfg-video-toggle"
              onClick={togglePlayback}
              aria-label={isPausedByUser ? 'Play manufacturing video' : 'Pause manufacturing video'}
            >
              {isPausedByUser ? <Play size={16} /> : <Pause size={16} />}
            </button>
          </div>

          <div className="mfg-content-panel">
            <div className="mfg-panel-decorations" aria-hidden="true">
              <svg className="mfg-decor-svg" viewBox="0 0 500 680" fill="none">
                <path
                  d="M-40,40 C60,90 140,150 240,170"
                  stroke="#8B1A2B"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
                <path
                  d="M30,660 C150,640 260,610 380,590"
                  stroke="#8B1A2B"
                  strokeWidth="1.5"
                  strokeOpacity="0.45"
                />
              </svg>
            </div>

            <div className="mfg-eyebrow-wrap">
              <span className="mfg-eyebrow">IN-HOUSE MANUFACTURING</span>
              <span className="mfg-eyebrow-line"></span>
            </div>

            <h2 className="mfg-main-heading">
              <span className="heading-white">From Concept</span>
              <br />
              <span className="heading-white">to </span>
              <span className="heading-cream">Creation</span>
            </h2>

            <p className="mfg-supporting-text">
              A complete in-house setup for custom, high-quality acrylic and MDF products.
            </p>

            <div className="mfg-capabilities-row">
              <div className="mfg-cap-col">
                <div className="mfg-cap-icon-wrap" aria-hidden="true">
                  <PencilIcon />
                </div>
                <span className="mfg-cap-label">
                  Design &amp;
                  <br />
                  Customization
                </span>
              </div>

              <div className="mfg-cap-separator" aria-hidden="true" />

              <div className="mfg-cap-col">
                <div className="mfg-cap-icon-wrap" aria-hidden="true">
                  <LaserBurstIcon />
                </div>
                <span className="mfg-cap-label">
                  CO₂ Laser
                  <br />
                  Cutting &amp;
                  <br />
                  Engraving
                </span>
              </div>

              <div className="mfg-cap-separator" aria-hidden="true" />

              <div className="mfg-cap-col">
                <div className="mfg-cap-icon-wrap" aria-hidden="true">
                  <Layers size={24} color="#F4E5CA" strokeWidth={1.8} />
                </div>
                <span className="mfg-cap-label">
                  Acrylic
                  <br />
                  Fabrication &amp;
                  <br />
                  Finishing
                </span>
              </div>

              <div className="mfg-cap-separator" aria-hidden="true" />

              <div className="mfg-cap-col">
                <div className="mfg-cap-icon-wrap" aria-hidden="true">
                  <Package size={24} color="#F4E5CA" strokeWidth={1.8} />
                </div>
                <span className="mfg-cap-label">
                  Quality Check
                  <br />
                  &amp; Bulk
                  <br />
                  Packaging
                </span>
              </div>
            </div>

            <div className="mfg-cta-wrap">
              <button
                type="button"
                className="mfg-book-order-btn"
                onClick={onBookOrder}
                id="mfg-book-order-btn"
              >
                <span>BOOK YOUR ORDER</span>
                <ArrowRight size={16} className="mfg-cta-arrow" />
              </button>
            </div>

            <div className="mfg-curve-divider" aria-hidden="true">
              <svg viewBox="0 0 100 680" preserveAspectRatio="none" className="mfg-curve-svg">
                <path
                  d="M 0,0 L 85,0 C 85,75 60,195 35,340 C 18,450 4,560 0,680 L 0,680 Z"
                  fill="#081D38"
                />
                <path
                  d="M 85,0 C 85,75 60,195 35,340 C 18,450 4,560 0,680"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
