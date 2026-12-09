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
  initialStartTime?: number;
  onTimeUpdate?: React.ReactEventHandler<HTMLVideoElement>;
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
    initialStartTime = 0.48,
    onTimeUpdate,
  },
  ref
) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const initialSeekDoneRef = useRef(false);
  const [isVisible, setIsVisible] = useState(false);

  useImperativeHandle(
    ref,
    () => ({
      getVideoElement: () => videoRef.current,
      seekAndPlay: (getNextTime) => {
        const vid = videoRef.current;
        if (!vid) return;
        initialSeekDoneRef.current = true;
        if (vid.readyState >= 1) {
          vid.currentTime = getNextTime(vid.currentTime);
        }
        vid.defaultMuted = true;
        vid.muted = true;
        vid.play().catch(() => {});
      },
    }),
    []
  );

  const revealIfAligned = useCallback(() => {
    const vid = videoRef.current;
    if (!vid) return;
    if (initialSeekDoneRef.current || vid.currentTime >= initialStartTime - 0.05) {
      setIsVisible(true);
    }
  }, [initialStartTime]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;

    vid.defaultMuted = true;
    vid.muted = true;
    vid.playsInline = true;

    const syncInitialFrameAndPlay = () => {
      vid.defaultMuted = true;
      vid.muted = true;
      if (!initialSeekDoneRef.current && vid.readyState >= 1) {
        initialSeekDoneRef.current = true;
        if (vid.currentTime < initialStartTime - 0.05) {
          try {
            vid.currentTime = initialStartTime;
          } catch {
            // ignore if seekable range not ready yet
          }
        }
      }
      if (vid.paused) {
        const p = vid.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {});
        }
      }
      if (vid.readyState >= 2) {
        setIsVisible(true);
      }
    };

    syncInitialFrameAndPlay();
    vid.addEventListener("loadedmetadata", syncInitialFrameAndPlay);
    vid.addEventListener("canplay", syncInitialFrameAndPlay);

    return () => {
      vid.removeEventListener("loadedmetadata", syncInitialFrameAndPlay);
      vid.removeEventListener("canplay", syncInitialFrameAndPlay);
    };
  }, [initialStartTime]);

  return (
    <video
      ref={videoRef}
      id={id}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      onSeeked={revealIfAligned}
      onCanPlay={revealIfAligned}
      onPlaying={revealIfAligned}
      onTimeUpdate={onTimeUpdate}
      style={{ opacity: isVisible ? targetOpacity : 0 }}
      className={className}
    >
      <source src={mobileSrc} media="(max-width: 767px)" type="video/mp4" />
      <source src={desktopSrc} type="video/mp4" />
    </video>
  );
});
