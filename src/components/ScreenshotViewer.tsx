'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectImage } from '@/lib/content';

const OpenContext = createContext<(index: number, from: HTMLElement) => void>(() => {});

/**
 * Wraps a project page. Any <ScreenshotButton index={i}> inside opens a full-screen
 * viewer at image i. Inside it you can move between all of the project's screenshots
 * by swiping, scrolling (wheel or trackpad), the arrow keys, the side buttons or the
 * thumbnails. Escape closes it.
 */
export function ScreenshotViewer({ images, children }: { images: ProjectImage[]; children: ReactNode }) {
  const [openAt, setOpenAt] = useState<number | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const open = useCallback((index: number, from: HTMLElement) => {
    opener.current = from;
    setOpenAt(index);
  }, []);

  const close = useCallback(() => {
    setOpenAt(null);
    opener.current?.focus();
  }, []);

  return (
    <OpenContext.Provider value={open}>
      {children}
      {openAt !== null ? createPortal(<Viewer images={images} start={openAt} onClose={close} />, document.body) : null}
    </OpenContext.Provider>
  );
}

export function ScreenshotButton({
  index,
  label,
  className = '',
  children,
}: {
  index: number;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const open = useContext(OpenContext);
  return (
    <button
      type="button"
      onClick={(e) => open(index, e.currentTarget)}
      aria-label={`View full screen: ${label}`}
      className={`group/shot relative block w-full cursor-zoom-in text-left ${className}`}
    >
      {children}
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-300 group-hover/shot:opacity-100 group-focus-visible/shot:opacity-100">
        View full screen
      </span>
    </button>
  );
}

function Viewer({ images, start, onClose }: { images: ProjectImage[]; start: number; onClose: () => void }) {
  const track = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastWheel = useRef(0);
  const [index, setIndex] = useState(start);
  const count = images.length;

  const go = useCallback(
    (i: number) => {
      const el = track.current;
      if (!el) return;
      const target = Math.max(0, Math.min(count - 1, i));
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollTo({ left: target * el.clientWidth, behavior: reduce ? 'auto' : 'smooth' });
    },
    [count],
  );

  // Jump to the clicked image before the first paint, without animating.
  useLayoutEffect(() => {
    const el = track.current;
    if (el) el.scrollLeft = start * el.clientWidth;
  }, [start]);

  // Lock page scroll and move focus into the dialog while it's open.
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    closeBtn.current?.focus();
    return () => {
      root.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(index + 1);
      else if (e.key === 'ArrowLeft') go(index - 1);
      else if (e.key === 'Home') go(0);
      else if (e.key === 'End') go(count - 1);
      else return;
      e.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, count, go, onClose]);

  // Keep the slide snapped to the screen if the window is resized.
  useEffect(() => {
    const onResize = () => {
      const el = track.current;
      if (el) el.scrollLeft = index * el.clientWidth;
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [index]);

  const onScroll = () => {
    const el = track.current;
    if (el) setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };

  // A vertical mouse wheel moves between images, one per notch-burst.
  // Horizontal trackpad swipes scroll the track natively.
  const onWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX) || Math.abs(e.deltaY) < 8) return;
    const now = Date.now();
    if (now - lastWheel.current < 450) return;
    lastWheel.current = now;
    go(index + (e.deltaY > 0 ? 1 : -1));
  };

  const current = images[index];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Screenshots, full screen"
      className="fixed inset-0 z-[80] flex flex-col bg-[#0B0C0F] text-white"
    >
      <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <p className="font-mono text-xs tracking-[0.12em] text-white/70" aria-live="polite">
          {index + 1} / {count}
        </p>
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close full screen view"
          className="inline-flex size-10 items-center justify-center rounded-full text-white/80 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X size={20} />
        </button>
      </div>

      <div className="relative min-h-0 flex-1">
        <div
          ref={track}
          onScroll={onScroll}
          onWheel={onWheel}
          className="no-scrollbar flex h-full snap-x snap-mandatory overflow-x-auto overscroll-contain"
        >
          {images.map((img, i) => (
            <figure
              key={img.src}
              className="flex h-full w-full shrink-0 snap-center items-center justify-center px-4 sm:px-20"
              aria-hidden={i !== index}
              onClick={(e) => e.target === e.currentTarget && onClose()}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={img.alt}
                width={1600}
                height={1000}
                draggable={false}
                className="max-h-full max-w-full select-none rounded-md object-contain shadow-2xl"
              />
            </figure>
          ))}
        </div>

        {count > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(index - 1)}
              disabled={index === 0}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:opacity-25 sm:inline-flex"
            >
              <ChevronLeft size={22} />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              disabled={index === count - 1}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 disabled:opacity-25 sm:inline-flex"
            >
              <ChevronRight size={22} />
            </button>
          </>
        ) : null}
      </div>

      <div className="px-4 pb-4 pt-3 sm:px-6">
        <p className="mx-auto min-h-[3rem] max-w-[70ch] text-center text-sm leading-relaxed text-white/75">
          {current?.caption ?? ''}
        </p>
        {count > 1 ? (
          <ul className="no-scrollbar mx-auto mt-3 flex max-w-full justify-center gap-2 overflow-x-auto">
            {images.map((img, i) => (
              <li key={img.src} className="shrink-0">
                <button
                  type="button"
                  onClick={() => go(i)}
                  aria-label={`Show screenshot ${i + 1} of ${count}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`block overflow-hidden rounded border transition-all ${
                    i === index ? 'border-white opacity-100' : 'border-white/10 opacity-45 hover:opacity-80'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt="" width={96} height={60} className="h-[42px] w-[67px] object-cover object-top" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}
        <p className="mt-3 hidden text-center text-xs text-white/40 sm:block">
          Scroll, swipe or use ← → to move between screenshots. Esc to close.
        </p>
      </div>
    </div>
  );
}
