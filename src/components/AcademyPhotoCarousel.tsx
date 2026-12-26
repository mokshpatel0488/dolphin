"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Globe2, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import { academy, facebookPhotos } from "@/data/academy";

export default function AcademyPhotoCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  useEffect(() => {
    if (paused || reducedMotion || facebookPhotos.length < 2) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % facebookPhotos.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, reducedMotion]);

  function showPrevious() {
    setActive((current) => (current - 1 + facebookPhotos.length) % facebookPhotos.length);
  }

  function showNext() {
    setActive((current) => (current + 1) % facebookPhotos.length);
  }

  const photo = facebookPhotos[active];

  return (
    <div
      className="academy-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Dolphin Academy photos from Facebook"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="carousel-source"><Globe2 size={13} /> FROM DOLPHIN ACADEMY ON FACEBOOK</div>
      <a
        className="carousel-image-link"
        href={photo.postUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open photo ${active + 1} of ${facebookPhotos.length} on Facebook`}
      >
        <Image
          key={photo.src}
          src={photo.src}
          alt={photo.alt}
          fill
          priority={active === 0}
          sizes="(max-width: 900px) 90vw, 48vw"
          className="carousel-photo"
        />
      </a>
      <div className="carousel-controls">
        <a href={academy.facebookUrl} target="_blank" rel="noopener noreferrer" className="carousel-facebook-link">
          VIEW FACEBOOK <Globe2 size={13} />
        </a>
        <div className="carousel-actions">
          <button type="button" onClick={showPrevious} aria-label="Previous Facebook photo"><ArrowLeft size={17} /></button>
          <span className="carousel-count">{String(active + 1).padStart(2, "0")} <i>/</i> {String(facebookPhotos.length).padStart(2, "0")}</span>
          <button type="button" onClick={showNext} aria-label="Next Facebook photo"><ArrowRight size={17} /></button>
          <button
            type="button"
            onClick={() => setPaused((current) => !current)}
            aria-label={reducedMotion ? "Automatic rotation disabled by reduced motion preference" : paused ? "Play automatic photo rotation" : "Pause automatic photo rotation"}
            aria-pressed={paused}
            disabled={reducedMotion}
          >
            {paused || reducedMotion ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
    </div>
  );
}
