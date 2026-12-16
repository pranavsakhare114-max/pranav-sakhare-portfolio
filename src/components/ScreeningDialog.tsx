"use client";

import { useEffect, useId, useRef } from "react";
import { categories, type CategorySlug, type Project } from "../lib/projects";
import styles from "./screening.module.css";

type ScreeningDialogProps = {
  category?: CategorySlug;
  videoId?: string;
  isReel?: boolean;
  reelId?: string;
  onSelect: (id: string) => void;
  onClose: () => void;
  onBrowse: () => void;
};

const accessLabels = {
  private: "Private on YouTube",
  unavailable: "Unavailable on YouTube",
};

function ProjectCard({ project, onSelect }: { project: Project; onSelect: (id: string) => void }) {
  const { id, title, format, access } = project;
  const thumbnail = `https://i.ytimg.com/vi/${id}/`;
  const fallback = thumbnail + "hqdefault.jpg";

  return (
    <button
      type="button"
      className={styles.card}
      data-project={id}
      data-format={format}
      onClick={() => onSelect(id)}
      aria-label={`Open ${title}${access ? ", " + accessLabels[access] : ""}`}
    >
      <span className={styles.still}>
        {access !== "private" && (
          <img
            src={thumbnail + (format === "vertical" ? "oar2.jpg" : "hq720.jpg")}
            alt=""
            loading="lazy"
            decoding="async"
            onError={({ currentTarget }) => {
              if (currentTarget.src === fallback) currentTarget.hidden = true;
              else currentTarget.src = fallback;
            }}
          />
        )}
        <span className={styles.playIcon} aria-hidden="true" />
      </span>
      <span className={styles.cardTitle} title={title}>{title}</span>
      <span className={styles.format}>
        {access ? accessLabels[access] : format === "vertical" ? "Short · 9:16" : "Film · 16:9"}
      </span>
    </button>
  );
}

function VideoPlayer({ project }: { project: Project }) {
  return (
    <div className={styles.playerArea}>
      <div className={styles.playerFrame} data-format={project.format}>
        <iframe
          key={project.id}
          title={`YouTube player for ${project.title}`}
          src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(project.id)}?playsinline=1&rel=0&autoplay=1`}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </div>
  );
}

export default function ScreeningDialog({
  category,
  videoId,
  isReel = false,
  reelId,
  onSelect,
  onClose,
  onBrowse,
}: ScreeningDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lastVideo = useRef<string | undefined>(undefined);
  const titleId = useId();
  const collection = categories.find((entry) => entry.slug === category);
  const project: Project | undefined = isReel && reelId
    ? { id: reelId, title: "Showreel", format: "horizontal" }
    : collection?.projects.find((entry) => entry.id === videoId);
  const projectId = project?.id;
  const reelPlaceholder = isReel && !project;
  const title = project?.title ?? (reelPlaceholder ? "Showreel coming soon." : collection?.title);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const opener = document.activeElement;
    const root = document.documentElement;
    const originalOverflow = root.style.overflow;
    dialog.showModal();
    root.style.overflow = "hidden";
    return () => {
      dialog.close();
      root.style.overflow = originalOverflow;
      const returnTarget = opener instanceof HTMLElement && opener.isConnected && opener !== document.body
        ? opener
        : document.getElementById("content");
      returnTarget?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!projectId && lastVideo.current) {
      const card = dialog.querySelector<HTMLButtonElement>(`[data-project="${CSS.escape(lastVideo.current)}"]`);
      lastVideo.current = undefined;
      if (card) {
        card.focus();
        return;
      }
    }
    lastVideo.current = projectId;
    dialog.scrollTop = 0;
    headingRef.current?.focus({ preventScroll: true });
  }, [projectId, category, isReel]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      data-mode={project ? "player" : reelPlaceholder ? "reel" : "gallery"}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}
    >
      <div className={styles.sheet}>
        <header className={styles.header}>
          <div className={styles.headingGroup}>
            {project && !isReel && (
              <button type="button" className={styles.back} onClick={onClose}>
                <span aria-hidden="true">←</span> Back to {collection?.title}
              </button>
            )}
            <h2 id={titleId} ref={headingRef} tabIndex={-1} className={styles.title}>{title}</h2>
            {!project && !isReel && collection && (
              <p className={styles.count}>
                {collection.projects.length} {collection.projects.length === 1 ? "project" : "projects"}
              </p>
            )}
            {project?.access && (
              <p className={styles.count}>{accessLabels[project.access]}</p>
            )}
          </div>
          {(!project || isReel) && (
            <button
              type="button"
              className={styles.close}
              onClick={onClose}
              aria-label={isReel ? "Close showreel" : "Close gallery"}
            >
              <span aria-hidden="true">×</span>
            </button>
          )}
        </header>
        {project ? (
          <VideoPlayer project={project} />
        ) : reelPlaceholder ? (
          <button type="button" className={styles.browse} onClick={onBrowse}>
            Browse Cinematic Cuts <span aria-hidden="true">→</span>
          </button>
        ) : collection && (
          <div className={styles.grid} data-count={collection.projects.length}>
            {collection.projects.map((entry) => (
              <ProjectCard key={entry.id} project={entry} onSelect={onSelect} />
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}
