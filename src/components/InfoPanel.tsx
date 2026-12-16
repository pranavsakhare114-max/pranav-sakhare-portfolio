"use client";

import { useEffect, useRef } from "react";
import type { InfoSection } from "../lib/navigation";
import styles from "./info.module.css";

const titles = { about: "About", experience: "Experience", contact: "Let’s talk." };

const contacts = [
  { name: "Email", value: "pranavsakhare114@gmail.com", href: "mailto:pranavsakhare114@gmail.com" },
  { name: "Instagram", value: "@p.r.n.av", href: "https://www.instagram.com/p.r.n.av/" },
  { name: "WhatsApp", value: "+91 96997 82876", href: "https://wa.me/919699782876" },
];

export default function InfoSectionPanel({ section }: { section: InfoSection }) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const panel = panelRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hash = `#${section}`;
    if (!panel || motion.matches || location.hash === hash || !("IntersectionObserver" in window)) return;

    const groups = Array.from(panel.querySelectorAll<HTMLElement>("[data-reading-group]"));
    const offscreen = groups.filter(group => {
      const bounds = group.getBoundingClientRect();
      return bounds.top >= window.innerHeight || bounds.bottom <= 0;
    });
    if (!offscreen.length) return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.intersectionRatio < 0.15) continue;
        (entry.target as HTMLElement).dataset.readingGroup = "entered";
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.15, rootMargin: "0px 0px -16px" });

    offscreen.forEach(group => {
      group.dataset.readingGroup = "waiting";
      observer.observe(group);
    });

    // Navigation and keyboard focus should present the full section immediately.
    function settle() {
      observer.disconnect();
      offscreen.forEach(group => { group.dataset.readingGroup = ""; });
    }
    function onHashChange() {
      if (location.hash === hash) settle();
    }
    panel.addEventListener("focusin", settle);
    window.addEventListener("hashchange", onHashChange);
    motion.addEventListener("change", settle);
    return () => {
      settle();
      panel.removeEventListener("focusin", settle);
      window.removeEventListener("hashchange", onHashChange);
      motion.removeEventListener("change", settle);
    };
  }, [section]);

  return (
    <div className={styles.panel} data-info-panel={section} ref={panelRef}>
      <div className={styles.layout}>
        <h2 className={styles.heading} id={`${section}-heading`} tabIndex={-1}>
          {titles[section]}
        </h2>
        {section === "about" && (
          <div>
            <p className={styles.statement} data-reading-group="">
              <span className={styles.phrase}><span className={styles.piece}>I’m Pranav Sakhare,</span></span>{" "}
              <span className={styles.phrase}><span className={styles.piece}>a video editor and motion designer.</span></span>
            </p>
            <p className={styles.description} data-reading-group="">
              <span className={styles.piece}>I create engaging finance content, brand advertisements, motion graphics and cinematic edits.</span>
            </p>
          </div>
        )}
        {section === "experience" && (
          <dl className={styles.credits}>
            <div data-reading-group="">
              <dt className={styles.piece}>Finance content creator</dt>
              <dd className={styles.piece}>Edited educational finance videos, YouTube videos and short-form reels.</dd>
            </div>
            <div data-reading-group="">
              <dt className={styles.piece}>Clothing brand</dt>
              <dd className={styles.piece}>Worked on video ad creatives for the brand’s Meta campaigns.</dd>
            </div>
          </dl>
        )}
        {section === "contact" && (
          <address className={styles.contacts}>
            {contacts.map(({ name, value, href }) => (
              <a
                key={name}
                href={href}
                data-reading-group=""
                target={name === "Email" ? undefined : "_blank"}
                rel={name === "Email" ? undefined : "noopener noreferrer"}
              >
                <span className={`${styles.channel} ${styles.piece}`}>{name}</span>
                <span className={`${styles.address} ${styles.piece}`}>{value}</span>
                <span className={`${styles.arrow} ${styles.piece}`} aria-hidden="true">↗</span>
              </a>
            ))}
          </address>
        )}
      </div>
    </div>
  );
}
