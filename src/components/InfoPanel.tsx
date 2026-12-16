import { useImperativeHandle, useLayoutEffect, useRef, type Ref } from "react";
import type { InfoSection } from "../lib/navigation";
import styles from "./info.module.css";

export type InfoHandle = { collapse: () => Promise<void> };

const titles = { about: "About me.", experience: "Experience.", contact: "Let’s talk." };

const contacts = [
  { name: "Email", value: "pranavsakhare114@gmail.com", href: "mailto:pranavsakhare114@gmail.com" },
  { name: "Instagram", value: "@p.r.n.av", href: "https://www.instagram.com/p.r.n.av/" },
  { name: "WhatsApp", value: "+91 96997 82876", href: "https://wa.me/919699782876" },
];

export default function InfoPanel({ section, onBack, ref }: {
  section: InfoSection;
  onBack: () => void;
  ref: Ref<InfoHandle>;
}) {
  const panel = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const scrim = useRef<HTMLDivElement>(null);
  const animations = useRef<Animation[]>([]);
  const closing = useRef<Promise<void> | null>(null);

  useLayoutEffect(() => {
    const sheet = panel.current;
    const backdrop = scrim.current;
    const homeScene = document.querySelector<HTMLElement>(".home-scene");
    const portal = homeScene?.querySelector<HTMLElement>(`[data-portal="${section}"]`);
    if (!sheet || !backdrop || !homeScene || !portal) return;
    const pref = window.matchMedia("(prefers-reduced-motion: reduce)");
    title.current?.focus({ preventScroll: true });
    if (pref.matches) return;

    const from = portal.getBoundingClientRect();
    const to = sheet.getBoundingClientRect();
    const scene = homeScene.getBoundingClientRect();
    const cx = from.left + from.width / 2;
    const cy = from.top + from.height / 2;
    const offset = `translate(${cx - to.left - to.width / 2}px, ${cy - to.top - to.height / 2}px)`;
    const scale = `scale(${from.width / to.width}, ${from.height / to.height})`;
    const options: KeyframeAnimationOptions = {
      duration: 490, easing: "cubic-bezier(.22,.72,.16,1)", fill: "both",
    };
    homeScene.style.transformOrigin = `${cx - scene.x}px ${cy - scene.y}px`;
    animations.current = [
      homeScene.animate([{ transform: "scale(1)" }, { transform: "scale(1.09)" }], options),
      backdrop.animate([{ opacity: 0 }, { opacity: 1 }], options),
      sheet.animate([{ transform: `${offset} ${scale}`, opacity: 0.45 }, { transform: "none", opacity: 1 }], options),
      sheet.firstElementChild!.animate([{ opacity: 0 }, { opacity: 0, offset: 0.16 }, { opacity: 1 }], options),
    ];
    const settle = () => { if (pref.matches) animations.current.forEach((a) => a.finish()); };
    pref.addEventListener("change", settle);
    return () => {
      pref.removeEventListener("change", settle);
      animations.current.forEach((a) => a.cancel());
      animations.current = [];
      closing.current = null;
      homeScene.style.removeProperty("transform-origin");
    };
  }, [section]);

  useImperativeHandle(ref, () => ({
    collapse() {
      if (closing.current) return closing.current;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return Promise.resolve();
      for (const animation of animations.current) {
        animation.updatePlaybackRate(-1.8);
        animation.play();
      }
      closing.current = Promise.allSettled(animations.current.map((a) => a.finished)).then(() => {});
      return closing.current;
    },
  }), []);

  return (
    <div className={styles.layer}>
      <div ref={scrim} className={styles.scrim} onClick={onBack} aria-hidden="true" />
      <section ref={panel} className={styles.panel} aria-labelledby="info-title">
        <div>
          <header className={styles.heading}>
            <h1 id="info-title" tabIndex={-1} ref={title}>{titles[section]}</h1>
            <button type="button" className={styles.back} onClick={onBack}><span aria-hidden="true">←</span> Back</button>
          </header>
          {section === "about" && <>
            <p className={styles.statement}>I’m Pranav Sakhare, a video editor and motion designer.</p>
            <p className={styles.body}>I create engaging finance content, brand advertisements, motion graphics and cinematic edits.</p>
          </>}
          {section === "experience" && <dl className={styles.experience}>
            <div><dt>Finance content creator</dt><dd>Edited educational finance videos, YouTube videos and short-form reels.</dd></div>
            <div><dt>Clothing brand</dt><dd>Worked on video ad creatives for the brand’s Meta campaigns.</dd></div>
          </dl>}
          {section === "contact" && <div className={styles.contactList}>
            {contacts.map(({ name, value, href }) => (
              <a key={name} href={href} target={name === "Email" ? undefined : "_blank"} rel={name === "Email" ? undefined : "noopener noreferrer"}>
                <span className={styles.channel}>{name}</span>
                <span className={styles.address}>{value}</span>
                <span aria-hidden="true" className={styles.arrow}>↗</span>
              </a>
            ))}
          </div>}
        </div>
      </section>
    </div>
  );
}
