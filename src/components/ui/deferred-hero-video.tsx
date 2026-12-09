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
  effectiveType?: string;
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
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          return;
        }
        const conn = (
          navigator as Navigator & { connection?: NetworkInformationLike }
        ).connection;
        if (
          conn?.saveData ||
          conn?.effectiveType === "slow-2g" ||
          conn?.effectiveType === "2g"
        ) {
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
        vid.currentTime = getNextTime(vid.currentTime);
        vid.play().catch(() => {});
      },
    }),
    [activateVideo, activeSrc]
  );

  useEffect(() => {
    if (!activeSrc) return;
    const vid = videoRef.current;
    if (!vid) return;

    const handleLoadedMetadata = () => {
      if (pendingSeekFnRef.current) {
        const fn = pendingSeekFnRef.current;
        pendingSeekFnRef.current = null;
        vid.currentTime = fn(vid.currentTime);
      }
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        vid.play().catch(() => {});
      }
    };

    if (vid.readyState >= 1) {
      handleLoadedMetadata();
    } else {
      vid.addEventListener("loadedmetadata", handleLoadedMetadata, {
        once: true,
      });
    }

    return () => {
      vid.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, [activeSrc]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let idleTimer: number | null = null;
    let cleanedUp = false;

    const trigger = () => {
      if (cleanedUp) return;
      cleanupListeners();
      activateVideo(false);
    };

    const cleanupListeners = () => {
      if (idleTimer !== null) {
        window.clearTimeout(idleTimer);
        idleTimer = null;
      }
      window.removeEventListener("pointerdown", trigger);
      window.removeEventListener("touchstart", trigger);
      window.removeEventListener("scroll", trigger);
      window.removeEventListener("keydown", trigger);
    };

    const scheduleAfterLoad = () => {
      if (cleanedUp) return;
      window.addEventListener("pointerdown", trigger, {
        once: true,
        passive: true,
      });
      window.addEventListener("touchstart", trigger, {
        once: true,
        passive: true,
      });
      window.addEventListener("scroll", trigger, {
        once: true,
        passive: true,
      });
      window.addEventListener("keydown", trigger, {
        once: true,
        passive: true,
      });
      idleTimer = window.setTimeout(trigger, 3200);
    };

    if (document.readyState === "complete") {
      scheduleAfterLoad();
    } else {
      window.addEventListener("load", scheduleAfterLoad, { once: true });
    }

    return () => {
      cleanedUp = true;
      window.removeEventListener("load", scheduleAfterLoad);
      cleanupListeners();
    };
  }, [activateVideo]);

  return (
    <video
      ref={videoRef}
      id={id}
      src={activeSrc}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      onPlaying={() => setIsReadyToShow(true)}
      onTimeUpdate={onTimeUpdate}
      style={{
        opacity: isReadyToShow ? targetOpacity : 0,
        transition: "opacity 420ms ease-out",
      }}
      className={className}
    />
  );
});
