"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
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

function projectDetail(project: Project) {
  if (project.access) return accessLabels[project.access];
  const format = project.format === "vertical" ? "Short" : "Film";
  return project.runtime ? `${format} · ${project.runtime}` : format;
}

function FilmStill({ project, featured = false }: { project: Project; featured?: boolean }) {
  if (project.access === "private") return null;
  const source = `https://i.ytimg.com/vi/${project.id}/`;
  const fallback = source + "hqdefault.jpg";
  return (
    <img
      src={source + (project.format === "vertical" ? "oar2.jpg" : "hq720.jpg")}
      loading={featured ? "eager" : "lazy"}
      decoding="async"
      alt=""
      onError={({ currentTarget }) => {
        if (currentTarget.src === fallback) currentTarget.hidden = true;
        else currentTarget.src = fallback;
      }}
    />
  );
}

function CloseButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button className={styles.close} type="button" aria-label={label} onClick={onClick}>
      <span aria-hidden="true" className={styles.cross}><span /><span /></span>
    </button>
  );
}

function Programme({ projects, header, initialId, onSelect }: {
  projects: Project[];
  header: ReactNode;
  initialId?: string;
  onSelect: (id: string, fromPreview: boolean) => void;
}) {
  const [preview, setPreview] = useState(() =>
    projects.find((entry) => entry.id === initialId) ?? projects.find((entry) => !entry.access) ?? projects[0]
  );
  const single = projects.length === 1;

  return (
    <div className={styles.programme} data-single={single}>
      {header}
      <button
        className={styles.feature}
        type="button"
        data-preview={preview.id}
        data-project={single ? preview.id : undefined}
        data-format={preview.format}
        onClick={() => onSelect(preview.id, true)}
        aria-label={`Open ${preview.title}${preview.access ? ", " + accessLabels[preview.access] : ""}`}
      >
        <span className={styles.imageWell}>
          <FilmStill key={preview.id} project={preview} featured />
          {preview.access === "private" && <span className={styles.privateSlate}>Private on YouTube</span>}
        </span>
        <span className={styles.transport}>
          <span className={styles.playDisc} aria-hidden="true"><span /></span>
          <span className={styles.featureTitle}>{preview.title}</span>
          {preview.runtime && <span className={styles.runTime}>{preview.runtime}</span>}
        </span>
      </button>
      {!single && (
        <ol className={styles.filmList} aria-label="Projects">
          {projects.map((entry, index) => (
            <li key={entry.id}>
              <button
                type="button"
                className={styles.row}
                data-project={entry.id}
                data-format={entry.format}
                data-active={preview.id === entry.id}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") setPreview(entry); }}
                onFocus={() => setPreview(entry)}
                onClick={() => onSelect(entry.id, false)}
                aria-label={`Open ${entry.title}, ${projectDetail(entry)}`}
              >
                <span className={styles.order} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className={styles.thumb}>
                  <FilmStill project={entry} />
                </span>
                <span className={styles.rowInfo}>
                  <span className={styles.rowTitle}>{entry.title}</span>
                  <span className={styles.detail}>{projectDetail(entry)}</span>
                </span>
                <span className={styles.rowPlay} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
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
  category, videoId, isReel = false, reelId, onSelect, onClose, onBrowse,
}: ScreeningDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const lastVideo = useRef<string | undefined>(undefined);
  const [returnPoint, setReturnPoint] = useState<{
    category?: CategorySlug; id: string; scrollTop: number; fromPreview: boolean;
  }>();
  const titleId = useId();
  const collection = categories.find((entry) => entry.slug === category);
  const project: Project | undefined = isReel && reelId
    ? { id: reelId, title: "Showreel", format: "horizontal" }
    : collection?.projects.find((entry) => entry.id === videoId);
  const projectId = project?.id;
  const gallery = !project && !isReel && collection;
  const title = project?.title ?? (isReel ? "Showreel coming soon." : collection?.title);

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
      const saved = returnPoint?.category === category && returnPoint?.id === lastVideo.current ? returnPoint : undefined;
      const attribute = saved?.fromPreview ? "data-preview" : "data-project";
      const trigger = dialog.querySelector<HTMLButtonElement>(`[${attribute}="${CSS.escape(lastVideo.current)}"]`);
      lastVideo.current = undefined;
      if (trigger) {
        if (saved) dialog.scrollTop = saved.scrollTop;
        trigger.focus({ preventScroll: Boolean(saved) });
        return;
      }
    }
    lastVideo.current = projectId;
    dialog.scrollTop = 0;
    headingRef.current?.focus({ preventScroll: true });
  }, [projectId, category, isReel, returnPoint]);

  const header = (
    <header className={styles.header}>
      <div>
        {project && !isReel && (
          <button type="button" className={styles.back} onClick={onClose}>
            <span aria-hidden="true">←</span> Back to {collection?.title}
          </button>
        )}
        <h2 id={titleId} ref={headingRef} tabIndex={-1} className={styles.title}>{title}</h2>
        {gallery && <p className={styles.count}>{gallery.projects.length} {gallery.projects.length === 1 ? "project" : "projects"}</p>}
        {project?.access && <p className={styles.count}>{accessLabels[project.access]}</p>}
      </div>
      {(!project || isReel) && <CloseButton onClick={onClose} label={isReel ? "Close showreel" : "Close gallery"} />}
    </header>
  );

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby={titleId}
      data-mode={project ? "player" : isReel ? "reel" : "gallery"}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const box = event.currentTarget.getBoundingClientRect();
        if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) onClose();
      }}
    >
      {gallery ? (
        <Programme
          key={gallery.slug}
          projects={gallery.projects}
          header={header}
          initialId={returnPoint?.category === category ? returnPoint?.id : undefined}
          onSelect={(id, fromPreview) => {
            setReturnPoint({ category, id, fromPreview, scrollTop: dialogRef.current?.scrollTop ?? 0 });
            onSelect(id);
          }}
        />
      ) : (
        <div className={styles.screening}>
          {header}
          {project ? <VideoPlayer project={project} /> : (
            <button type="button" className={styles.browse} onClick={onBrowse}>
              Browse Cinematic Cuts <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      )}
    </dialog>
  );
}
