"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type LoaderPhase = "swimming" | "completing";

export default function AcademyLoader() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(true);
  const [phase, setPhase] = useState<LoaderPhase>("swimming");
  const [progress, setProgress] = useState(0);
  const completingRef = useRef(false);
  const routeTargetRef = useRef<string | null>(null);
  const fallbackTimerRef = useRef<number | undefined>(undefined);
  const completionTimerRef = useRef<number | undefined>(undefined);

  const clearTimers = useCallback(() => {
    window.clearTimeout(fallbackTimerRef.current);
    window.clearTimeout(completionTimerRef.current);
  }, []);

  const finish = useCallback(() => {
    if (completingRef.current) return;
    completingRef.current = true;
    window.clearTimeout(fallbackTimerRef.current);
    setProgress(100);
    setPhase("completing");

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    completionTimerRef.current = window.setTimeout(() => {
      setVisible(false);
    }, reducedMotion ? 160 : 620);
  }, []);

  const begin = useCallback((target: string | null) => {
    clearTimers();
    routeTargetRef.current = target;
    completingRef.current = false;
    setProgress(0);
    setPhase("swimming");
    setVisible(true);
    fallbackTimerRef.current = window.setTimeout(finish, 20000);
  }, [clearTimers, finish]);

  useEffect(() => {
    const onDomReady = () => setProgress((current) => Math.max(current, 70));
    const onLoad = () => {
      if (routeTargetRef.current === null) finish();
    };
    let domReadyFrame: number | undefined;
    if (document.readyState === "complete") finish();
    else {
      if (document.readyState === "interactive") domReadyFrame = window.requestAnimationFrame(onDomReady);
      else document.addEventListener("DOMContentLoaded", onDomReady, { once: true });
      window.addEventListener("load", onLoad, { once: true });
    }

    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const target = event.target;
      if (!(target instanceof Element)) return;
      const anchor = target.closest("a");
      if (!anchor || anchor.target || anchor.hasAttribute("download")) return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin || destination.pathname === window.location.pathname) return;
      begin(destination.pathname);
    };
    const onPopState = () => {
      if (window.location.pathname !== pathname) begin(window.location.pathname);
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);

    return () => {
      if (domReadyFrame !== undefined) window.cancelAnimationFrame(domReadyFrame);
      document.removeEventListener("DOMContentLoaded", onDomReady);
      window.removeEventListener("load", onLoad);
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      clearTimers();
      completingRef.current = false;
    };
  }, [begin, clearTimers, finish, pathname]);

  useEffect(() => {
    if (routeTargetRef.current && pathname === routeTargetRef.current) {
      routeTargetRef.current = null;
      finish();
    }
  }, [finish, pathname]);

  if (!visible) return null;

  return (
    <div className={`academy-loader${phase === "completing" ? " is-completing" : ""}`} role="status" aria-label="Diving into knowledge">
      <div className="loader-atmosphere" aria-hidden="true" />
      <div className="loader-content">
        <p className="loader-eyebrow">DOLPHIN ACADEMY · AHMEDABAD</p>
        <h1 className="loader-title">A little curiosity<br /><em>goes a long way.</em></h1>
        <div className="loader-scene" aria-hidden="true">
          <div className="loader-progress-track">
            <span className="loader-progress-fill" style={{ width: `${progress}%` }} />
            <span className="loader-progress-dolphin" style={{ left: `${progress}%` }}>
              <Image src="/favicon.webp" alt="" width={48} height={48} priority />
            </span>
          </div>
        </div>
        <div className="loader-status">
          <span>DIVING INTO KNOWLEDGE...</span>
          <span className="loader-status-dots" aria-hidden="true"><i /><i /><i /></span>
        </div>
        <p className="loader-note">Preparing your learning journey</p>
      </div>
    </div>
  );
}
