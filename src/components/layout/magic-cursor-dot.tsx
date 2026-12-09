"use client";

import React, { useEffect, useRef } from "react";
import "./magic-cursor-dot.css";

const isIframeNode = (node: EventTarget | null): boolean =>
  node instanceof Element &&
  (node.tagName === "IFRAME" || Boolean(node.closest("iframe")));

export function MagicCursorDot() {
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const cursorEl = dotRef.current;
    if (!cursorEl) return;

    const desktopFinePointerMq = window.matchMedia(
      "(min-width: 1056px) and (hover: hover) and (pointer: fine)"
    );
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    let targetX = -40;
    let targetY = -40;
    let curX = -40;
    let curY = -40;
    let visible = false;
    let rafId = 0;
    let lastTime = 0;

    const canRun = () =>
      desktopFinePointerMq.matches && !reducedMotionMq.matches;

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTime = 0;
    };

    const hideCursor = () => {
      visible = false;
      cursorEl.style.opacity = "0";
      stopLoop();
    };

    const step = (now: number) => {
      if (!visible || !canRun()) {
        rafId = 0;
        lastTime = 0;
        return;
      }

      const dt =
        lastTime > 0 && now > lastTime
          ? Math.min(48, now - lastTime)
          : 16.67;
      lastTime = now;

      const alpha = 1 - Math.exp(-dt * 0.022);
      curX += (targetX - curX) * alpha;
      curY += (targetY - curY) * alpha;

      if (Math.hypot(targetX - curX, targetY - curY) < 0.12) {
        curX = targetX;
        curY = targetY;
        cursorEl.style.transform = `translate3d(${curX - 4}px, ${curY - 4}px, 0)`;
        rafId = 0;
        lastTime = 0;
        return;
      }

      cursorEl.style.transform = `translate3d(${(curX - 4).toFixed(2)}px, ${(curY - 4).toFixed(2)}px, 0)`;
      rafId = requestAnimationFrame(step);
    };

    const ensureLoop = () => {
      if (rafId === 0) {
        lastTime = 0;
        rafId = requestAnimationFrame(step);
      }
    };

    const updatePosition = (
      clientX: number,
      clientY: number,
      target: EventTarget | null
    ) => {
      if (!canRun() || isIframeNode(target)) {
        hideCursor();
        return;
      }

      targetX = clientX;
      targetY = clientY;

      if (!visible) {
        curX = targetX;
        curY = targetY;
        visible = true;
        cursorEl.style.transform = `translate3d(${curX - 4}px, ${curY - 4}px, 0)`;
        cursorEl.style.opacity = "0.85";
        return;
      }

      ensureLoop();
    };

    const onPointerEvent = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        hideCursor();
        return;
      }
      updatePosition(e.clientX, e.clientY, e.target);
    };

    const onDragOver = (e: DragEvent) => {
      if (e.clientX > 0 || e.clientY > 0) {
        updatePosition(e.clientX, e.clientY, e.target);
      }
    };

    const onPointerOver = (e: PointerEvent) => {
      if (isIframeNode(e.target)) {
        hideCursor();
      }
    };

    const onDocPointerOut = (e: MouseEvent) => {
      if (!e.relatedTarget || isIframeNode(e.relatedTarget)) {
        hideCursor();
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        hideCursor();
      }
    };

    const onMediaChange = () => {
      if (!canRun()) {
        hideCursor();
      }
    };

    const capturePassive: AddEventListenerOptions = {
      capture: true,
      passive: true,
    };

    window.addEventListener("pointermove", onPointerEvent, capturePassive);
    window.addEventListener("pointerdown", onPointerEvent, capturePassive);
    window.addEventListener("dragover", onDragOver, capturePassive);
    window.addEventListener("dragend", hideCursor, true);
    document.addEventListener("pointerover", onPointerOver, capturePassive);
    document.addEventListener("pointerout", onDocPointerOut, capturePassive);
    document.addEventListener("mouseout", onDocPointerOut, capturePassive);
    window.addEventListener("blur", hideCursor);
    document.addEventListener("visibilitychange", onVisibilityChange);
    desktopFinePointerMq.addEventListener("change", onMediaChange);
    reducedMotionMq.addEventListener("change", onMediaChange);

    return () => {
      stopLoop();
      window.removeEventListener("pointermove", onPointerEvent, true);
      window.removeEventListener("pointerdown", onPointerEvent, true);
      window.removeEventListener("dragover", onDragOver, true);
      window.removeEventListener("dragend", hideCursor, true);
      document.removeEventListener("pointerover", onPointerOver, true);
      document.removeEventListener("pointerout", onDocPointerOut, true);
      document.removeEventListener("mouseout", onDocPointerOut, true);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      desktopFinePointerMq.removeEventListener("change", onMediaChange);
      reducedMotionMq.removeEventListener("change", onMediaChange);
    };
  }, []);

  return (
    <div
      ref={dotRef}
      id="magic-cursor-dot"
      className="magic-cursor-dot"
      aria-hidden="true"
    />
  );
}
