"use client";

import React, { useEffect, useRef, useState } from "react";

interface DeferredMapFrameProps {
  id: string;
  title: string;
  src: string;
  className?: string;
  wrapperClassName?: string;
  style?: React.CSSProperties;
}

export function DeferredMapFrame({
  id,
  title,
  src,
  className,
  wrapperClassName,
  style,
}: DeferredMapFrameProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return;

    const matchesMapHash = () => {
      const hash = window.location.hash.toLowerCase();
      return (
        hash === "#ubicacion" ||
        hash === "#mapa-consultorio" ||
        hash === `#${id.toLowerCase()}`
      );
    };

    if (matchesMapHash()) {
      setShouldLoad(true);
      return;
    }

    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setShouldLoad(true);
      return;
    }

    let observer: IntersectionObserver | null = null;

    const startObserving = () => {
      if (observer) return;
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setShouldLoad(true);
            observer?.disconnect();
          }
        },
        { rootMargin: "180px 0px" }
      );
      observer.observe(el);
    };

    const rect = el.getBoundingClientRect();
    const isInitiallyVisible = rect.top < window.innerHeight;

    const onUserScrollOrIntent = () => {
      cleanupIntent();
      startObserving();
    };

    const cleanupIntent = () => {
      window.removeEventListener("scroll", onUserScrollOrIntent);
      window.removeEventListener("touchstart", onUserScrollOrIntent);
      window.removeEventListener("pointerdown", onUserScrollOrIntent);
      window.removeEventListener("keydown", onUserScrollOrIntent);
    };

    if (isInitiallyVisible) {
      startObserving();
    } else {
      window.addEventListener("scroll", onUserScrollOrIntent, {
        once: true,
        passive: true,
      });
      window.addEventListener("touchstart", onUserScrollOrIntent, {
        once: true,
        passive: true,
      });
      window.addEventListener("pointerdown", onUserScrollOrIntent, {
        once: true,
        passive: true,
      });
      window.addEventListener("keydown", onUserScrollOrIntent, {
        once: true,
        passive: true,
      });
    }

    const onHashChange = () => {
      if (matchesMapHash()) {
        cleanupIntent();
        observer?.disconnect();
        setShouldLoad(true);
      }
    };

    window.addEventListener("hashchange", onHashChange);
    return () => {
      cleanupIntent();
      observer?.disconnect();
      window.removeEventListener("hashchange", onHashChange);
    };
  }, [id, shouldLoad]);

  return (
    <div ref={hostRef} className={wrapperClassName}>
      {shouldLoad ? (
        <iframe
          id={id}
          title={title}
          src={src}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          style={style}
          className={className}
        />
      ) : null}
    </div>
  );
}
