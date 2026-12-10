"use client";

import { Camera, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { gallery } from "@/content/site";
import { publicHref } from "@/lib/registerLink";
import { cn } from "@/lib/utils";
import { Dialog } from "./ui/Dialog";
import { Reveal } from "./ui/Reveal";
import { Container, SectionHeading } from "./ui/Section";

const { photos } = gallery;
type Photo = (typeof photos)[number];

const full = (photo: Photo) => publicHref(`${gallery.folder}/${photo.file}`);
const thumb = (photo: Photo) => publicHref(`${gallery.folder}/thumbs/${photo.file}`);

// Grid cells each tile covers. The same spans work in 2 columns (phones) and 4 columns
// (tablets and up): "big" and "wide" take a full row on 2 columns.
const TILE: Record<NonNullable<Photo["tile"]> | "normal", string> = {
  big: "col-span-2 row-span-2",
  wide: "col-span-2",
  normal: "",
};

/** Photos from the Level 1 test: a mosaic that opens into a full-screen viewer. */
export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <section
        id="gallery"
        className="relative isolate overflow-hidden bg-forest-950 py-16 text-ivory-50 sm:py-20 lg:py-28"
      >
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -right-40 top-0 size-[30rem] rounded-full bg-gold-500/10 blur-3xl" />
          <div className="absolute -left-32 bottom-0 size-[26rem] rounded-full bg-forest-600/25 blur-3xl" />
        </div>

        <Container>
          <div className="grid gap-x-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-end">
            <SectionHeading eyebrow={gallery.eyebrow} title={gallery.title} tone="dark" className="mb-6 lg:mb-0" />
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-pretty text-ivory-50/75 sm:text-lg">{gallery.lead}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold-400/40 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-gold-300">
                <Camera aria-hidden className="size-4" />
                {photos.length} photos · tap to enlarge
              </p>
            </Reveal>
          </div>

          <ul className="mt-10 grid grid-flow-dense auto-rows-[8.5rem] grid-cols-2 gap-2 sm:auto-rows-[10.5rem] sm:gap-3 md:auto-rows-[9.5rem] md:grid-cols-4 lg:mt-14 lg:auto-rows-[13rem] lg:gap-4 xl:auto-rows-[15rem]">
            {photos.map((photo, index) => (
              <li key={photo.file} className={TILE[photo.tile ?? "normal"]}>
                <Reveal delay={(index % 4) * 0.06} y={20} className="h-full">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(index)}
                    aria-label={`Open photo ${index + 1} of ${photos.length}: ${photo.alt}`}
                    className="group relative block size-full overflow-hidden rounded-2xl bg-forest-900 ring-1 ring-ivory-50/10 transition-shadow hover:ring-2 hover:ring-gold-400 sm:rounded-3xl"
                  >
                    <Image
                      src={thumb(photo)}
                      alt=""
                      fill
                      sizes={photo.tile === "big" ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                      className={cn(
                        "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]",
                        photo.anchor === "top" && "object-top",
                      )}
                    />
                    {/* Soft shade so the icon and badge read on bright photos */}
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-linear-to-t from-forest-950/60 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden
                      className="absolute bottom-2.5 right-2.5 flex size-8 scale-90 items-center justify-center rounded-full bg-ivory-50/90 text-forest-900 opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:opacity-100 sm:bottom-3 sm:right-3 sm:size-9"
                    >
                      <Expand className="size-4" />
                    </span>
                    {index === 0 && (
                      <span
                        aria-hidden
                        className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-3 py-1 text-[0.625rem] font-extrabold uppercase tracking-[0.16em] text-forest-950 shadow-lg sm:left-4 sm:top-4 sm:text-xs"
                      >
                        <span className="size-1.5 rounded-full bg-forest-900" />
                        Level 1 · 9 Dec 2026
                      </span>
                    )}
                  </button>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Outside the section: its isolated stacking layer would keep the viewer below the navbar. */}
      <Lightbox index={openIndex} onChange={setOpenIndex} />
    </>
  );
}

/** Full-screen viewer: arrows, arrow keys or a swipe move between photos. */
function Lightbox({ index, onChange }: { index: number | null; onChange: (index: number | null) => void }) {
  const open = index !== null;
  const [direction, setDirection] = useState(0);
  const photo = index === null ? null : photos[index];

  function go(step: number) {
    if (index === null) return;
    setDirection(step);
    onChange((index + step + photos.length) % photos.length);
  }

  // Arrow keys while the viewer is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // Fetch the neighbours ahead of time so moving between photos feels instant.
  useEffect(() => {
    if (index === null) return;
    for (const step of [1, -1]) {
      const next = new window.Image();
      next.src = full(photos[(index + step + photos.length) % photos.length]);
    }
  }, [index]);

  return (
    <Dialog
      open={open}
      onClose={() => onChange(null)}
      labelledBy="gallery-viewer-caption"
      overlayClassName="bg-forest-950/95 p-3 sm:p-6"
      className="max-w-6xl"
    >
      {photo && index !== null && (
        <figure className="relative text-ivory-50">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-300">
              {index + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={() => onChange(null)}
              aria-label="Close"
              className="flex size-11 items-center justify-center rounded-full border border-ivory-50/25 transition-colors hover:bg-ivory-50/10"
            >
              <X aria-hidden className="size-5" />
            </button>
          </div>

          <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-black/30 sm:rounded-3xl">
            <AnimatePresence initial={false} mode="popLayout" custom={direction}>
              <motion.div
                key={photo.file}
                custom={direction}
                initial={{ opacity: 0, x: direction * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -60 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragSnapToOrigin
                dragElastic={0.4}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
                className="flex w-full cursor-grab touch-pan-y items-center justify-center active:cursor-grabbing"
              >
                <Image
                  src={full(photo)}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  draggable={false}
                  priority
                  className="h-auto max-h-[calc(100svh-11rem)] w-auto max-w-full select-none object-contain"
                />
              </motion.div>
            </AnimatePresence>

            {[
              { step: -1, label: "Previous photo", Icon: ChevronLeft, side: "left-2 sm:left-4" },
              { step: 1, label: "Next photo", Icon: ChevronRight, side: "right-2 sm:right-4" },
            ].map(({ step, label, Icon, side }) => (
              <button
                key={step}
                type="button"
                onClick={() => go(step)}
                aria-label={label}
                className={cn(
                  "absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-ivory-50/90 text-forest-950 shadow-lg transition-transform hover:scale-105 sm:size-12",
                  side,
                )}
              >
                <Icon aria-hidden className="size-5 sm:size-6" />
              </button>
            ))}
          </div>

          <figcaption
            id="gallery-viewer-caption"
            className="mx-auto mt-3 max-w-3xl text-center text-sm leading-relaxed text-ivory-50/80 sm:text-base"
          >
            {photo.alt}
          </figcaption>
        </figure>
      )}
    </Dialog>
  );
}
