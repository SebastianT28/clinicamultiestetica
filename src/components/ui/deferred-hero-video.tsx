"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

export interface DeferredHeroVideoHandle {
  getVideoElement: () => HTMLVideoElement | null;
  seekAndPlay: (getNextTime: (currentTime: number) => number) => void;
}

interface DeferredHeroVideoProps {
  id: string;
  desktopSrc: string;
  mobileSrc: string;
  className?: string;
  targetOpacity?: number;
  onTimeUpdate?: React.ReactEventHandler<HTMLVideoElement>;
}

interface NetworkInformationLike {
  saveData?: boolean;
}

export const DeferredHeroVideo = forwardRef<
  DeferredHeroVideoHandle,
  DeferredHeroVideoProps
>(function DeferredHeroVideo(
  {
    id,
    desktopSrc,
    mobileSrc,
    className,
    targetOpacity = 1,
    onTimeUpdate,
  },
  ref
) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const activatedRef = useRef(false);
  const pendingSeekFnRef = useRef<((currentTime: number) => number) | null>(
    null
  );
  const [activeSrc, setActiveSrc] = useState<string | undefined>(undefined);
  const [isReadyToShow, setIsReadyToShow] = useState(false);

  const pickResponsiveSrc = useCallback(() => {
    if (typeof window === "undefined") return desktopSrc;
    return window.innerWidth < 768 ? mobileSrc : desktopSrc;
  }, [desktopSrc, mobileSrc]);

  const activateVideo = useCallback(
    (forceEvenOnDataSaver = false) => {
      if (activatedRef.current) return;

      if (!forceEvenOnDataSaver && typeof window !== "undefined") {
        const conn = (
          navigator as Navigator & { connection?: NetworkInformationLike }
        ).connection;
        if (conn?.saveData) {
          return;
        }
      }

      activatedRef.current = true;
      setActiveSrc(pickResponsiveSrc());
    },
    [pickResponsiveSrc]
  );

  useImperativeHandle(
    ref,
    () => ({
      getVideoElement: () => videoRef.current,
      seekAndPlay: (getNextTime) => {
        const vid = videoRef.current;
        if (!activatedRef.current || !vid || !activeSrc) {
          pendingSeekFnRef.current = getNextTime;
          activateVideo(true);
          return;
        }
        if (vid.readyState >= 1) {
          vid.currentTime = getNextTime(vid.currentTime);
        } else {
          pendingSeekFnRef.current = getNextTime;
        }
        vid.muted = true;
        vid.play().catch(() => {});
      },
    }),
    [activateVideo, activeSrc]
  );

  // Desktop (>= 768px): auto-start 120ms after first frame.
  // Mobile (< 768px): auto-start immediately on first touch/scroll OR automatically 2.6s after window load
  // so mobile CPUs finish React hydration & LCP paint without video-decode TBT contention.
  useEffect(() => {
    if (typeof window === "undefined") return;

    let timerId: number | null = null;
    let rafId = 0;
    let cleanedUp = false;

    const isMobileViewport = window.innerWidth < 768;

    if (!isMobileViewport) {
      rafId = window.requestAnimationFrame(() => {
        timerId = window.setTimeout(() => {
          if (!cleanedUp) activateVideo(false);
        }, 120);
      });
      return () => {
        cleanedUp = true;
        window.cancelAnimationFrame(rafId);
        if (timerId !== null) window.clearTimeout(timerId);
      };
    }

    const triggerMobile = () => {
      if (cleanedUp) return;
      cleanupMobileListeners();
      activateVideo(false);
    };

    const cleanupMobileListeners = () => {
      if (timerId !== null) {
        window.clearTimeout(timerId);
        timerId = null;
      }
      window.removeEventListener("touchstart", triggerMobile);
      window.removeEventListener("touchmove", triggerMobile);
      window.removeEventListener("pointerdown", triggerMobile);
      window.removeEventListener("scroll", triggerMobile);
    };

    const scheduleMobileAutoStart = () => {
      if (cleanedUp) return;
      window.addEventListener("touchstart", triggerMobile, {
        once: true,
        passive: true,
      });
      window.addEventListener("touchmove", triggerMobile, {
        once: true,
        passive: true,
      });
      window.addEventListener("pointerdown", triggerMobile, {
        once: true,
        passive: true,
      });
      window.addEventListener("scroll", triggerMobile, {
        once: true,
        passive: true,
      });
      timerId = window.setTimeout(triggerMobile, 3300);
    };

    if (document.readyState === "complete") {
      scheduleMobileAutoStart();
    } else {
      window.addEventListener("load", scheduleMobileAutoStart, { once: true });
    }

    return () => {
      cleanedUp = true;
      window.removeEventListener("load", scheduleMobileAutoStart);
      cleanupMobileListeners();
    };
  }, [activateVideo]);

  // Ensure muted autoplay kicks off reliably across Chrome, Safari, Edge, iOS, and Android
  useEffect(() => {
    if (!activeSrc) return;
    const vid = videoRef.current;
    if (!vid) return;

    vid.defaultMuted = true;
    vid.muted = true;
    vid.playsInline = true;
    vid.load();

    const applySeekAndPlay = () => {
      vid.defaultMuted = true;
      vid.muted = true;
      if (pendingSeekFnRef.current && vid.readyState >= 1) {
        const fn = pendingSeekFnRef.current;
        pendingSeekFnRef.current = null;
        vid.currentTime = fn(vid.currentTime);
      }
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    };

    applySeekAndPlay();
    vid.addEventListener("loadedmetadata", applySeekAndPlay, { once: true });
    vid.addEventListener("canplay", applySeekAndPlay, { once: true });

    return () => {
      vid.removeEventListener("loadedmetadata", applySeekAndPlay);
      vid.removeEventListener("canplay", applySeekAndPlay);
    };
  }, [activeSrc]);

  const markReady = useCallback(() => {
    setIsReadyToShow(true);
  }, []);

  return (
    <video
      ref={videoRef}
      id={id}
      src={activeSrc}
      autoPlay={Boolean(activeSrc)}
      muted
      loop
      playsInline
      preload={activeSrc ? "auto" : "none"}
      aria-hidden="true"
      onLoadedData={markReady}
      onCanPlay={markReady}
      onPlaying={markReady}
      onTimeUpdate={onTimeUpdate}
      style={{
        opacity: isReadyToShow ? targetOpacity : 0,
      }}
      className={className}
    />
  );
});
