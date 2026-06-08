"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  FiChevronLeft,
  FiChevronRight,
  FiX,
  FiZoomIn,
  FiZoomOut,
} from "react-icons/fi";

const ZOOM_LEVELS = [1, 1.25, 1.5, 2, 2.5, 3];

export default function GalleryLightbox({
  images,
  activeIndex,
  onClose,
  onIndexChange,
}) {
  const [zoomStep, setZoomStep] = useState(0);
  const [mounted, setMounted] = useState(false);

  const isOpen = activeIndex !== null && activeIndex >= 0;
  const current = isOpen ? images[activeIndex] : null;
  const scale = ZOOM_LEVELS[zoomStep];
  const canZoomIn = zoomStep < ZOOM_LEVELS.length - 1;
  const canZoomOut = zoomStep > 0;

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    setZoomStep(0);
  }, [activeIndex]);

  const goPrev = useCallback(
    (e) => {
      e?.stopPropagation?.();
      if (!images.length) return;
      onIndexChange((activeIndex - 1 + images.length) % images.length);
    },
    [activeIndex, images.length, onIndexChange],
  );

  const goNext = useCallback(
    (e) => {
      e?.stopPropagation?.();
      if (!images.length) return;
      onIndexChange((activeIndex + 1) % images.length);
    },
    [activeIndex, images.length, onIndexChange],
  );

  const zoomIn = useCallback(() => {
    setZoomStep((s) => Math.min(s + 1, ZOOM_LEVELS.length - 1));
  }, []);

  const zoomOut = useCallback(() => {
    setZoomStep((s) => Math.max(s - 1, 0));
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "+" || e.key === "=") zoomIn();
      if (e.key === "-") zoomOut();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose, goPrev, goNext, zoomIn, zoomOut]);

  if (!mounted || !isOpen || !current) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex flex-col bg-black/95"
      role="dialog"
      aria-modal="true"
      aria-label="Gallery image viewer"
    >
      <div className="flex shrink-0 items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-white/70 sm:text-sm">
          {activeIndex + 1} / {images.length}
        </p>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={zoomOut}
            disabled={!canZoomOut}
            aria-label="Zoom out"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
          >
            <FiZoomOut className="h-5 w-5" />
          </button>
          <span className="min-w-[3rem] text-center text-xs font-bold text-white sm:text-sm">
            {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            onClick={zoomIn}
            disabled={!canZoomIn}
            aria-label="Zoom in"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40 sm:h-10 sm:w-10"
          >
            <FiZoomIn className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="ml-1 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white/10 sm:h-10 sm:w-10"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        className="relative flex min-h-0 flex-1 cursor-default items-center justify-center overflow-auto px-14 py-2 sm:px-20"
        onClick={onClose}
        onWheel={(e) => {
          if (e.ctrlKey || e.metaKey) return;
          e.preventDefault();
          if (e.deltaY < 0) zoomIn();
          else zoomOut();
        }}
      >
          {images.length > 1 && (
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-black/80 sm:left-4 sm:h-11 sm:w-11"
            >
              <FiChevronLeft className="h-6 w-6" />
            </button>
          )}

          <div
            role="presentation"
            className="relative h-[min(88vh,900px)] w-[min(94vw,1600px)] min-h-[50vh] shrink-0 transition-transform duration-200 ease-out"
            style={{
              transform: `scale(${scale})`,
              transformOrigin: "center center",
            }}
            onClick={(e) => e.stopPropagation()}
            onDoubleClick={(e) => {
              e.stopPropagation();
              if (canZoomIn) zoomIn();
              else zoomOut();
            }}
          >
            <Image
              src={current.image}
              alt={current.alt}
              fill
              className="object-contain select-none"
              sizes="95vw"
              quality={100}
              priority
              unoptimized
              draggable={false}
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={goNext}
              aria-label="Next image"
              className="absolute right-2 top-1/2 z-30 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-black/60 text-white shadow-lg backdrop-blur-sm transition-colors hover:bg-black/80 sm:right-4 sm:h-11 sm:w-11"
            >
              <FiChevronRight className="h-6 w-6" />
            </button>
          )}
      </div>

      {current.alt && (
        <p
          className="shrink-0 cursor-pointer px-4 pb-4 text-center text-xs text-white/60 sm:text-sm"
          onClick={onClose}
        >
          {current.alt}
        </p>
      )}
    </div>,
    document.body,
  );
}
