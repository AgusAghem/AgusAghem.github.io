import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocale } from '../context/LocaleContext';
import { portfolioContent, type ProjectCaseStudy, type ProjectMediaItem } from '../data/portfolio';
import { Skeleton } from './Skeleton';

interface ProjectOverlayProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

const stagger = (ms: number): CSSProperties =>
  ({ '--stagger-delay': `${ms}ms` }) as CSSProperties;

function MediaPreview({
  item,
  mockupNotice,
  onZoom,
}: {
  item: ProjectMediaItem;
  mockupNotice: string;
  onZoom?: () => void;
}) {
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const [errorSrc, setErrorSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const isReady = Boolean(item.src && (loadedSrc === item.src || errorSrc === item.src));
  const hasError = Boolean(item.src && errorSrc === item.src);

  useEffect(() => {
    if (!item.src || item.type !== 'image') return;
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoadedSrc(item.src);
    }
  }, [item.src, item.type]);

  if (item.src && item.type === 'image') {
    if (item.fit === 'logo') {
      return (
        <div className="relative flex w-full items-center justify-center rounded-xl border border-slate-200 bg-white px-8 py-14 sm:px-14 sm:py-20 dark:border-zinc-700">
          {!isReady && (
            <Skeleton className="absolute inset-8 sm:inset-12" />
          )}
          <img
            ref={imgRef}
            src={item.src}
            alt={item.title}
            onLoad={() => setLoadedSrc(item.src ?? null)}
            onError={() => setErrorSrc(item.src ?? null)}
            className={`block h-auto max-h-36 w-auto max-w-full object-contain transition-opacity duration-300 sm:max-h-44 ${
              isReady && !hasError ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </div>
      );
    }

    return (
      <button
        type="button"
        onClick={onZoom}
        aria-label={`Zoom ${item.title}`}
        className={`group relative block w-full cursor-zoom-in overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
          !isReady ? 'aspect-video bg-slate-100 dark:bg-zinc-900' : ''
        }`}
      >
        {!isReady && (
          <Skeleton className="absolute inset-0 rounded-xl" />
        )}
        <img
          ref={imgRef}
          src={item.src}
          alt={item.title}
          onLoad={() => setLoadedSrc(item.src ?? null)}
          onError={() => setErrorSrc(item.src ?? null)}
          className={`block h-auto w-full transition-all duration-300 group-hover:scale-[1.01] ${
            isReady && !hasError ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </button>
    );
  }

  if (item.src && item.type === 'video') {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-lg bg-black">
        {!isReady && (
          <Skeleton className="absolute inset-0 rounded-lg" />
        )}
        <video
          src={item.src}
          controls
          playsInline
          onLoadedData={() => setLoadedSrc(item.src ?? null)}
          onError={() => setErrorSrc(item.src ?? null)}
          className={`h-full w-full rounded-lg bg-black object-contain transition-opacity duration-300 ${
            isReady && !hasError ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    );
  }

  // Clean mockup frame until real screenshots/videos are added to public/media/
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-lg border border-dashed border-slate-300 bg-slate-100/80 p-5 dark:border-zinc-700 dark:bg-zinc-900/90">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-zinc-700" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-zinc-700" />
        </div>
        <span className="rounded bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] font-medium uppercase text-sky-700 dark:text-sky-300">
          {item.type === 'video' ? 'Workflow Video' : 'Screenshot'}
        </span>
      </div>

      <div className="my-auto flex flex-col items-center justify-center py-8 text-center">
        {item.type === 'video' ? (
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-sky-500/40 bg-sky-500/10 text-sky-600 dark:text-sky-400">
            ▶
          </div>
        ) : (
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-lg border border-slate-300 bg-white font-mono text-xs text-slate-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
            UI
          </div>
        )}
        <p className="text-sm font-semibold text-slate-800 dark:text-zinc-100">{item.title}</p>
        <p className="mt-1 max-w-md text-xs text-slate-600 dark:text-zinc-400">{item.caption}</p>
      </div>

      <p className="font-mono text-[11px] text-slate-500 dark:text-zinc-500">{mockupNotice}</p>
    </div>
  );
}

export function ProjectOverlay({ project, onClose }: ProjectOverlayProps) {
  const { locale } = useLocale();
  const { sections } = portfolioContent[locale];
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);
  const lightboxRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    setActiveMediaIdx(0);
    setIsZoomed(false);
  }, [project?.id]);

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (isZoomed && !dialog.open) {
      dialog.showModal();
    } else if (!isZoomed && dialog.open) {
      dialog.close();
    }
  }, [isZoomed]);

  const imageIndices = project
    ? project.media
        .map((m, idx) => (m.type === 'image' && m.src ? idx : -1))
        .filter((idx) => idx !== -1)
    : [];
  const currentImagePos = imageIndices.indexOf(activeMediaIdx);

  const goPrevImage = () => {
    if (imageIndices.length <= 1 || currentImagePos === -1) return;
    const prevPos = (currentImagePos - 1 + imageIndices.length) % imageIndices.length;
    setActiveMediaIdx(imageIndices[prevPos]);
  };

  const goNextImage = () => {
    if (imageIndices.length <= 1 || currentImagePos === -1) return;
    const nextPos = (currentImagePos + 1) % imageIndices.length;
    setActiveMediaIdx(imageIndices[nextPos]);
  };

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false);
        } else {
          onClose();
        }
      } else if (isZoomed && e.key === 'ArrowLeft') {
        goPrevImage();
      } else if (isZoomed && e.key === 'ArrowRight') {
        goNextImage();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, isZoomed, activeMediaIdx, onClose]);

  if (!project) return null;

  const currentMedia = project.media[activeMediaIdx] ?? project.media[0];

  return (
    <div
      id="project-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className={`fixed inset-0 z-50 bg-slate-50/95 backdrop-blur-md dark:bg-zinc-950/95 ${
        isZoomed ? 'overflow-hidden' : 'overflow-y-auto'
      }`}
    >
      <div className="animate-overlay-enter mx-auto min-h-screen max-w-5xl px-6 py-10 sm:py-14">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-6 dark:border-zinc-800">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-medium uppercase tracking-wider text-sky-700 dark:text-sky-400">
              {project.contextBadge}
            </span>
            <span className="text-slate-300 dark:text-zinc-700">·</span>
            <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
              {project.visibilityBadge}
            </span>
          </div>

          <div className="flex items-center gap-3">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-lg bg-sky-600 px-3.5 py-1.5 font-mono text-xs font-semibold text-white transition hover:bg-sky-500 dark:bg-sky-500 dark:text-zinc-950 dark:hover:bg-sky-400"
              >
                {project.liveDemoLabel ?? sections.liveDemoLabel} ↗
              </a>
            )}
            <button
              id="project-overlay-close"
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-slate-700 transition hover:border-sky-500 hover:text-sky-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-sky-400 dark:hover:text-sky-400"
            >
              {sections.closeCaseStudy}
            </button>
          </div>
        </div>

        {/* Title & Summary */}
        <div style={stagger(80)} className="animate-fade-up mt-8 space-y-4">
          <h2
            id="case-study-title"
            className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white"
          >
            {project.title}
          </h2>
          <p className="max-w-3xl text-base leading-relaxed text-slate-600 dark:text-zinc-300">
            {project.summary}
          </p>
          <div className="flex flex-wrap gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-medium text-sky-700 dark:text-sky-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Media Showcase */}
        {currentMedia && (
          <section id="project-overlay-media" style={stagger(160)} className="animate-fade-up mt-10">
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-zinc-400">
              {sections.mediaLabel}
            </h3>
            <div
              className={
                currentMedia.src && currentMedia.type === 'image'
                  ? 'w-full overflow-hidden rounded-xl shadow-sm'
                  : 'aspect-video w-full overflow-hidden rounded-xl bg-white shadow-sm dark:bg-zinc-900'
              }
            >
              <MediaPreview
                item={currentMedia}
                mockupNotice={sections.mediaMockupNotice}
                onZoom={() => {
                  if (currentMedia.type === 'image' && currentMedia.src && currentMedia.fit !== 'logo') {
                    setIsZoomed(true);
                  }
                }}
              />
            </div>

            {project.media.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {project.media.map((m, idx) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setActiveMediaIdx(idx)}
                    className={`rounded-lg border px-3 py-1.5 text-left font-mono text-xs transition ${
                      idx === activeMediaIdx
                        ? 'border-sky-500 bg-sky-500/10 text-sky-700 dark:border-sky-400 dark:text-sky-300'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-zinc-700'
                    }`}
                  >
                    {m.type === 'video' ? '▶ ' : '◻ '}
                    {m.title}
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Problem, Key Features & Architecture */}
        <div style={stagger(240)} className="animate-fade-up mt-12 grid gap-10 lg:grid-cols-2">
          <div className="space-y-8">
            <section>
              <h3 className="mb-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
                {sections.problemLabel}
              </h3>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                {project.problemContext}
              </p>
            </section>

            <section>
              <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
                {sections.featuresLabel}
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
                {project.keyFeatures.map((feat) => (
                  <li key={feat} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section className="rounded-xl border border-slate-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/60">
            <h3 className="mb-4 font-mono text-xs font-semibold uppercase tracking-widest text-sky-700 dark:text-sky-400">
              {sections.architectureLabel}
            </h3>
            <ul className="space-y-3.5 text-sm leading-relaxed text-slate-700 dark:text-zinc-300">
              {project.architectureHighlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {currentMedia?.type === 'image' && currentMedia.src && (
        <dialog
          ref={lightboxRef}
          aria-label={currentMedia.title}
          onCancel={(e) => {
            e.preventDefault();
            setIsZoomed(false);
          }}
          onClick={(e) => {
            if (e.target === lightboxRef.current) {
              setIsZoomed(false);
            }
          }}
          className="fixed inset-0 m-0 h-screen w-screen max-h-none max-w-none border-none bg-zinc-950/85 p-6 backdrop-blur-md backdrop:bg-transparent open:flex open:items-center open:justify-center sm:p-10"
        >
          {/* Discrete top-right close button */}
          <button
            type="button"
            onClick={() => setIsZoomed(false)}
            aria-label="Close lightbox"
            className="fixed top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-zinc-900/75 text-zinc-300 transition hover:bg-zinc-800 hover:text-white"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-4 w-4">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Previous image button */}
          {imageIndices.length > 1 && (
            <button
              type="button"
              onClick={goPrevImage}
              aria-label="Previous image"
              className="fixed left-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-zinc-900/75 text-zinc-200 transition hover:bg-zinc-800 hover:text-white sm:left-6"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Centered full-size image */}
          <img
            src={currentMedia.src}
            alt={currentMedia.title}
            className="max-h-[88vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
          />

          {/* Next image button */}
          {imageIndices.length > 1 && (
            <button
              type="button"
              onClick={goNextImage}
              aria-label="Next image"
              className="fixed right-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-zinc-900/75 text-zinc-200 transition hover:bg-zinc-800 hover:text-white sm:right-6"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Subtle bottom title & counter */}
          <div className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-zinc-900/80 px-3.5 py-1 font-mono text-xs text-zinc-300">
            {currentImagePos + 1} / {imageIndices.length} · {currentMedia.title}
          </div>
        </dialog>
      )}
    </div>
  );
}
