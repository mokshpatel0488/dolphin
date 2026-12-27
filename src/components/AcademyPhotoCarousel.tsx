"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Globe2, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from "react";
import { academy, facebookPhotos } from "@/data/academy";

const imageSizes = "(max-width: 600px) 100vw, (max-width: 1200px) 92vw, 1200px";
const slideVariants = {
  enter: (step: -1 | 1) => ({ opacity: 0, x: step * 36 }),
  center: { opacity: 1, x: 0 },
  exit: (step: -1 | 1) => ({ opacity: 0, x: step * -36 }),
};

export default function AcademyPhotoCarousel() {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<-1 | 1>(1);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [failedPhotos, setFailedPhotos] = useState<Set<string>>(() => new Set());
  const activeRef = useRef(0);
  const transitioning = useRef(false);
  const pointerStart = useRef<{ id: number; x: number } | null>(null);
  const suppressClick = useRef(false);
  const transitionTimer = useRef<number | null>(null);
  const clickTimer = useRef<number | null>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setReducedMotion(preference.matches);
    updatePreference();
    preference.addEventListener("change", updatePreference);
    return () => preference.removeEventListener("change", updatePreference);
  }, []);

  const transitionTo = useCallback((index: number, step: -1 | 1) => {
    if (transitioning.current || facebookPhotos.length < 2) return;
    transitioning.current = true;
    activeRef.current = index;
    setDirection(step);
    setActive(index);
    setIsTransitioning(true);
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
    transitionTimer.current = window.setTimeout(() => {
      transitioning.current = false;
      setIsTransitioning(false);
    }, reducedMotion ? 60 : 650);
  }, [reducedMotion]);

  const moveBy = useCallback((step: -1 | 1) => {
    const index = (activeRef.current + step + facebookPhotos.length) % facebookPhotos.length;
    transitionTo(index, step);
  }, [transitionTo]);

  const goToPhoto = useCallback((index: number) => {
    if (index === activeRef.current || transitioning.current) return;
    const distance = (index - activeRef.current + facebookPhotos.length) % facebookPhotos.length;
    transitionTo(index, distance <= facebookPhotos.length / 2 ? 1 : -1);
  }, [transitionTo]);

  useEffect(() => {
    const scheduleClickReset = () => {
      if (clickTimer.current !== null) window.clearTimeout(clickTimer.current);
      clickTimer.current = window.setTimeout(() => {
        suppressClick.current = false;
      }, 140);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (pointerStart.current?.id === event.pointerId && Math.abs(event.clientX - pointerStart.current.x) > 8) {
        suppressClick.current = true;
      }
    };
    const onPointerUp = (event: PointerEvent) => {
      if (pointerStart.current?.id !== event.pointerId) return;
      const offset = event.clientX - pointerStart.current.x;
      pointerStart.current = null;
      if (Math.abs(offset) > 48) {
        suppressClick.current = true;
        scheduleClickReset();
        moveBy(offset < 0 ? 1 : -1);
      } else if (suppressClick.current) {
        scheduleClickReset();
      }
    };
    const onPointerCancel = (event: PointerEvent) => {
      if (pointerStart.current?.id !== event.pointerId) return;
      pointerStart.current = null;
      if (suppressClick.current) scheduleClickReset();
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
    };
  }, [moveBy]);

  useEffect(() => {
    if (paused || hovered || focused || reducedMotion || facebookPhotos.length < 2) return;
    const timer = window.setInterval(() => moveBy(1), 4000);
    return () => window.clearInterval(timer);
  }, [paused, hovered, focused, reducedMotion, moveBy]);

  useEffect(() => () => {
    if (transitionTimer.current !== null) window.clearTimeout(transitionTimer.current);
    if (clickTimer.current !== null) window.clearTimeout(clickTimer.current);
  }, []);

  function startSwipe(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.button !== 0 || transitioning.current) return;
    pointerStart.current = { id: event.pointerId, x: event.clientX };
  }

  const photo = facebookPhotos[active];
  const nextPhoto = facebookPhotos[(active + 1) % facebookPhotos.length];

  return (
    <div
      className="academy-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Official Dolphin Academy photographs"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div className="carousel-source"><Globe2 size={13} /> FROM DOLPHIN ACADEMY ON FACEBOOK</div>
      <div
        className="carousel-viewport"
        onPointerDown={startSwipe}
        onClickCapture={(event) => {
          if (suppressClick.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.a
            key={photo.src}
            className="carousel-slide"
            href={photo.postUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open academy photo ${active + 1} of ${facebookPhotos.length} on Facebook`}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: reducedMotion ? 0 : 0.52, ease: [0.22, 0.61, 0.36, 1] }}
          >
            {failedPhotos.has(photo.src) ? (
              <span className="carousel-fallback" role="status">This academy photo is temporarily unavailable.</span>
            ) : (
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload={active === 0}
                sizes={imageSizes}
                className="carousel-photo"
                onError={() => setFailedPhotos((current) => new Set(current).add(photo.src))}
              />
            )}
          </motion.a>
        </AnimatePresence>
        <button
          type="button"
          className="carousel-arrow carousel-arrow-previous"
          onClick={() => moveBy(-1)}
          aria-label="Previous Facebook photo"
          disabled={isTransitioning}
        >
          <ArrowLeft size={19} />
        </button>
        <button
          type="button"
          className="carousel-arrow carousel-arrow-next"
          onClick={() => moveBy(1)}
          aria-label="Next Facebook photo"
          disabled={isTransitioning}
        >
          <ArrowRight size={19} />
        </button>
        <div className="carousel-next-preload" aria-hidden="true">
          <Image src={nextPhoto.src} alt="" fill loading="eager" sizes={imageSizes} />
        </div>
      </div>
      <div className="carousel-controls">
        <a href={academy.facebookUrl} target="_blank" rel="noopener noreferrer" className="carousel-facebook-link">
          VIEW FACEBOOK <Globe2 size={13} />
        </a>
        <div className="carousel-actions">
          <span className="carousel-count" aria-live="polite">
            {String(active + 1).padStart(2, "0")} <i>/</i> {String(facebookPhotos.length).padStart(2, "0")}
          </span>
          <div className="carousel-pagination" role="group" aria-label="Choose academy photo">
            {facebookPhotos.map((item, index) => (
              <button
                type="button"
                key={item.src}
                onClick={() => goToPhoto(index)}
                aria-label={`Show photo ${index + 1}`}
                aria-current={active === index ? "true" : undefined}
                disabled={isTransitioning}
              />
            ))}
          </div>
          <button
            type="button"
            className="carousel-pause"
            onClick={() => setPaused((current) => !current)}
            aria-label={reducedMotion ? "Automatic rotation disabled by reduced motion preference" : paused ? "Resume automatic photo rotation" : "Pause automatic photo rotation"}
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
