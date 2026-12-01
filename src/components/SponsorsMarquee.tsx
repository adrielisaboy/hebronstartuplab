import React, { useState } from "react";
import { Sparkles } from "lucide-react";

export interface SponsorLogo {
  name: string;
  logo: string;
  className?: string;
}

export const SPONSOR_LOGOS: SponsorLogo[] = [
  { name: "Reavo", logo: "/assets/reavo.webp" },
  { name: "ASG", logo: "/assets/asg.webp" },
  { name: "DevSpace", logo: "/assets/devspace.webp" },
  { name: "360 Men", logo: "/assets/360men.webp" },
  { name: "LeadSage", logo: "/assets/leadsage.webp" },
  { name: "TedX", logo: "/assets/tedx.webp" },
  { name: "Prime", logo: "/assets/prime.webp" },
  { name: "Scribble Green", logo: "/assets/scribblegreen.webp" },
];

interface SponsorsMarqueeProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
}

export function SponsorsMarquee({
  eyebrow = "Our Global Sponsors",
  title = "Backed by world-class partners & sponsors.",
  description,
  className = "",
}: SponsorsMarqueeProps) {
  // Duplicate the list 3 times for completely seamless infinite loop
  const repeatedLogos = [...SPONSOR_LOGOS, ...SPONSOR_LOGOS, ...SPONSOR_LOGOS];
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className={`sponsors-section ${className}`} aria-label="Our Global Sponsors">
      <div className="sponsors-header" data-reveal>
        <div className="sponsors-badge">
          <Sparkles size={13} className="sponsors-sparkle" />
          <span className="eyebrow eyebrow--pill">{eyebrow}</span>
        </div>
        {title && <h2 className="sponsors-title">{title}</h2>}
        {description && <p className="sponsors-desc">{description}</p>}
      </div>

      <div className="sponsors-marquee-container">
        <button
          className="marquee-toggle"
          type="button"
          aria-controls="sponsor-marquee-track"
          onClick={() => setIsPaused((paused) => !paused)}
        >
          {isPaused ? "Play sponsor animation" : "Pause sponsor animation"}
        </button>
        <ul className="visually-hidden" aria-label="Sponsors">
          {SPONSOR_LOGOS.map((sponsor) => <li key={sponsor.name}>{sponsor.name}</li>)}
        </ul>
        {/* Single continuous line of logos */}
        <div className="marquee-track-wrapper">
          <div
            id="sponsor-marquee-track"
            className={`marquee-track marquee-track--continuous ${isPaused ? "is-paused" : ""}`}
            aria-hidden="true"
          >
            {repeatedLogos.map((sponsor, idx) => (
              <div
                key={`${sponsor.name}-${idx}`}
                className="sponsor-logo-item"
                title={sponsor.name}
              >
                <img
                  src={sponsor.logo}
                  alt=""
                  className="sponsor-img"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Gradient edge masks */}
        <div className="marquee-fade-left" aria-hidden="true" />
        <div className="marquee-fade-right" aria-hidden="true" />
      </div>
    </section>
  );
}

export default SponsorsMarquee;
