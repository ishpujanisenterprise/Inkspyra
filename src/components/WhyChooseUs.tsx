import React from 'react';
import { Compass } from 'lucide-react';
import './WhyChooseUs.css';

const WORKFLOW_STEPS = [
  {
    roman: 'I',
    title: 'Brief & Scope',
    detail: 'Dimensions, quantities, and timelines aligned upfront.',
  },
  {
    roman: 'II',
    title: 'Sample Review',
    detail: 'Material finishes and construction approved together.',
  },
  {
    roman: 'III',
    title: 'Live Updates',
    detail: 'Milestone progress shared across every batch stage.',
  },
  {
    roman: 'IV',
    title: 'Dispatch Ready',
    detail: 'Final quality sign-off and coordinated delivery.',
  },
] as const;

const CRAFT_MEDIUMS = [
  'Rigid Packaging',
  'Optical Acrylic',
  'Laser-Cut MDF',
  'Bespoke Finishing',
] as const;

export const WhyChooseUs: React.FC = React.memo(() => {
  return (
    <section
      className="partnership-section"
      id="why-us"
      aria-labelledby="partnership-heading"
    >
      <div className="container partnership-container">
        {/* Asymmetric Editorial Header */}
        <header className="partnership-header">
          <div className="partnership-header-left">
            <div className="partnership-eyebrow-row">
              <span className="partnership-eyebrow-rule" aria-hidden="true" />
              <span className="partnership-eyebrow">
                Dependability &amp; Excellence
              </span>
            </div>
            <h2 className="partnership-title" id="partnership-heading">
              Manufacturing Partner
              <br />
              <span className="partnership-title-accent">You Can Rely On</span>
            </h2>
          </div>

          <div className="partnership-header-right">
            <p className="partnership-intro">
              From the first concept to the final finish, we bring thoughtful
              design, precise craftsmanship, and dependable production together
              to create products that meet your expectations.
            </p>
            <div className="partnership-thread" aria-label="Partnership progression">
              <span>Concept</span>
              <span className="partnership-thread-dot" aria-hidden="true" />
              <span>Craft</span>
              <span className="partnership-thread-dot" aria-hidden="true" />
              <span>Scale</span>
              <span className="partnership-thread-dot" aria-hidden="true" />
              <span>Delivery</span>
            </div>
          </div>
        </header>

        {/* Connected 4-Capability Editorial Composition */}
        <div className="partnership-bento">
          {/* 01 · Custom Design Support (Wide Horizontal Split) */}
          <article className="cap-panel cap-design">
            <div className="cap-design-layout">
              <div className="cap-media-frame cap-design-media">
                <img
                  src="/images/about-modern-vision-studio.webp"
                  alt="Custom packaging prototypes, unfolded box dieline, brass caliper, optical acrylic squares, and wood veneer swatches arranged on a sunlit travertine table"
                  className="cap-media-img"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
                <span className="cap-media-caption" aria-hidden="true">
                  <span className="cap-caption-swatch" />
                  Concept &amp; Material Study
                </span>
              </div>

              <div className="cap-design-body">
                <div>
                  <div className="cap-meta-row">
                    <span className="cap-index">01</span>
                    <span className="cap-meta-rule" aria-hidden="true" />
                    <span className="cap-label">Concept &amp; Specification</span>
                  </div>
                  <h3 className="cap-title">Custom Design Support</h3>
                  <p className="cap-desc">
                    Thoughtfully tailored designs developed around your vision,
                    product requirements, and brand identity.
                  </p>
                  <ul className="cap-attributes" aria-label="Custom design highlights">
                    <li>Bespoke Sizing</li>
                    <li>Material Pairing</li>
                    <li>Brand Identity</li>
                  </ul>
                </div>

                <div className="cap-design-note">
                  <Compass size={15} strokeWidth={1.6} aria-hidden="true" />
                  <span>Open to discussing custom requirements from sketch to prototype</span>
                </div>
              </div>
            </div>
          </article>

          {/* 02 · Precision Finish (Vertical Gallery Plate) */}
          <article className="cap-panel cap-precision">
            <div className="cap-media-frame cap-precision-media">
              <img
                src="/images/about-inkspyra-brand-studio.webp"
                alt="Close-up of a craftsman fitting a precision laser-cut geometric wood filigree lid onto a matte deep-navy rigid box beside a clear optical acrylic block and material swatches"
                className="cap-media-img"
                width={1024}
                height={1024}
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="cap-precision-body">
              <div className="cap-meta-row">
                <span className="cap-index">02</span>
                <span className="cap-meta-rule" aria-hidden="true" />
                <span className="cap-label">Craftsmanship &amp; Detail</span>
              </div>
              <h3 className="cap-title">Precision Finish</h3>
              <p className="cap-desc">
                Every detail matters. We focus on refined finishing, material
                quality, and consistency throughout production.
              </p>
              <ul className="cap-attributes" aria-label="Precision finish highlights">
                <li>Clean Edges</li>
                <li>Fine Joinery</li>
                <li>Material Integrity</li>
              </ul>
            </div>
          </article>

          {/* 03 · Bulk Order Capability (Champagne Exhibition Mat Plate) */}
          <article className="cap-panel cap-bulk">
            <div className="cap-bulk-mat">
              <div className="cap-media-frame cap-bulk-media">
                <img
                  src="/images/catalog-custom-wedding-collection.webp"
                  alt="Coordinated collection of consistently manufactured ivory and champagne-beige rigid boxes, hatboxes, silk pouches, and laser-cut trays styled on travertine plinths"
                  className="cap-media-img"
                  width={1200}
                  height={800}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <div className="cap-bulk-body">
              <div className="cap-meta-row">
                <span className="cap-index">03</span>
                <span className="cap-meta-rule" aria-hidden="true" />
                <span className="cap-label">Organised Production</span>
              </div>
              <h3 className="cap-title">Bulk Order Capability</h3>
              <p className="cap-desc">
                Reliable production support for larger requirements, with
                attention to consistency, quality, and timely coordination.
              </p>
              <ul className="cap-attributes" aria-label="Bulk order highlights">
                <li>Structured Batches</li>
                <li>Uniform Quality</li>
                <li>Scheduled Dispatch</li>
              </ul>
            </div>
          </article>

          {/* 04 · Clear Communication (Deep Navy Editorial Workflow Ledger) */}
          <article className="cap-panel cap-communication">
            <div className="cap-comm-inner">
              <div className="cap-comm-header">
                <div className="cap-meta-row">
                  <span className="cap-index">04</span>
                  <span className="cap-meta-rule" aria-hidden="true" />
                  <span className="cap-label">Project Coordination</span>
                </div>
                <h3 className="cap-title">Clear Communication</h3>
                <p className="cap-desc">
                  Clear updates, responsive coordination, and transparent
                  communication from initial discussion to final delivery.
                </p>
              </div>

              <ol className="cap-workflow" aria-label="Project communication workflow">
                {WORKFLOW_STEPS.map((step) => (
                  <li key={step.roman} className="cap-workflow-step">
                    <span className="cap-step-node" aria-hidden="true">
                      {step.roman}
                    </span>
                    <div className="cap-step-copy">
                      <span className="cap-step-name">{step.title}</span>
                      <span className="cap-step-detail">{step.detail}</span>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="cap-comm-footer">
                <div className="cap-comm-pillars">
                  <span className="cap-comm-pillar">Dedicated Coordination</span>
                  <span className="cap-comm-pillar">Transparent Timelines</span>
                  <span className="cap-comm-pillar">Responsive Support</span>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Quiet Editorial Signature Strip */}
        <footer className="partnership-footer-strip">
          <p className="partnership-motto">
            Thoughtfully designed. Precisely crafted. Dependably delivered.
          </p>
          <div className="partnership-mediums" aria-label="Core manufacturing mediums">
            {CRAFT_MEDIUMS.map((medium) => (
              <span key={medium} className="partnership-medium-tag">
                {medium}
              </span>
            ))}
          </div>
        </footer>
      </div>
    </section>
  );
});
