"use client";

import { useEffectEvent, useLayoutEffect, useRef } from "react";
import { categories, type CategorySlug } from "../lib/projects";
import { revealMosaic } from "./theatreScene";
import styles from "./theatre.module.css";

interface TheatreProps {
  imageUrl?: string;
  reveal: boolean;
  onRevealEnd: () => void;
  onCategory: (slug: CategorySlug) => void;
}

export default function Theatre({
  imageUrl = "/assets/theatre.webp", reveal, onRevealEnd, onCategory,
}: TheatreProps) {
  const art = useRef<HTMLCanvasElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const photograph = useRef<HTMLImageElement>(null);
  const complete = useEffectEvent(onRevealEnd);

  useLayoutEffect(() => {
    if (!reveal && window.location.hash === "#portfolio" && document.activeElement === document.body) {
      title.current?.focus({ preventScroll: true });
    }
  }, [reveal]);

  useLayoutEffect(() => {
    if (!reveal) return;
    const canvas = art.current;
    const photo = photograph.current;
    const ctx = canvas?.getContext("2d", { alpha: false });
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canvas || !photo || !ctx || motion.matches) {
      complete();
      return;
    }

    let cancelled = false;
    let stop: (() => void) | undefined;
    function finish() {
      if (cancelled) return;
      cancelled = true;
      stop?.();
      complete();
    }

    function onMotionChange(event: MediaQueryListEvent) {
      if (event.matches) finish();
    }
    motion.addEventListener("change", onMotionChange);
    void photo.decode().then(() => {
      if (!cancelled) stop = revealMosaic(canvas, ctx, photo, finish);
    }).catch(finish);

    return () => {
      cancelled = true;
      stop?.();
      motion.removeEventListener("change", onMotionChange);
    };
  }, [imageUrl, reveal]);

  return (
    <section className={styles.room} aria-labelledby="theatre-title">
      <h1 ref={title} className={styles.accessibleTitle} id="theatre-title" tabIndex={-1}>Portfolio screening room</h1>
      <div className={styles.viewport}>
        <div className={styles.poster} data-revealing={reveal}>
          <img
            ref={photograph}
            className={styles.photo}
            src={imageUrl}
            width={1448}
            height={1086}
            decoding="async"
            alt="Pranav stands in the cinema aisle facing a screen titled Edited by p.r.n.av."
          />
          <canvas ref={art} className={styles.art} aria-hidden="true" />
          <div className={styles.categories} role="group" aria-label="Portfolio categories" inert={reveal}>
            {categories.map((category, index) => (
              <button
                className={styles.category}
                key={category.slug}
                onClick={() => onCategory(category.slug)}
                type="button"
              >
                <span className={styles.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.name}>{category.title}</span>
                <span className={styles.count}>{category.projects.length} {category.projects.length === 1 ? "project" : "projects"}</span>
                <span className={styles.open} aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
