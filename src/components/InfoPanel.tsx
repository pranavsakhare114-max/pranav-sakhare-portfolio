import type { InfoSection } from "../lib/navigation";
import styles from "./info.module.css";

const titles = { about: "About", experience: "Experience", contact: "Let’s talk." };

const contacts = [
  { name: "Email", value: "pranavsakhare114@gmail.com", href: "mailto:pranavsakhare114@gmail.com" },
  { name: "Instagram", value: "@p.r.n.av", href: "https://www.instagram.com/p.r.n.av/" },
  { name: "WhatsApp", value: "+91 96997 82876", href: "https://wa.me/919699782876" },
];

export default function InfoSectionPanel({ section }: { section: InfoSection }) {
  return (
    <div className={styles.panel} data-info-panel={section}>
      <div className={styles.layout}>
        <h2 className={styles.heading} id={`${section}-heading`} tabIndex={-1}>
          {titles[section]}
        </h2>
        {section === "about" && (
          <div>
            <p className={styles.statement}>I’m Pranav Sakhare, a video editor and motion designer.</p>
            <p className={styles.description}>
              I create engaging finance content, brand advertisements, motion graphics and cinematic edits.
            </p>
          </div>
        )}
        {section === "experience" && (
          <dl className={styles.credits}>
            <div>
              <dt>Finance content creator</dt>
              <dd>Edited educational finance videos, YouTube videos and short-form reels.</dd>
            </div>
            <div>
              <dt>Clothing brand</dt>
              <dd>Worked on video ad creatives for the brand’s Meta campaigns.</dd>
            </div>
          </dl>
        )}
        {section === "contact" && (
          <address className={styles.contacts}>
            {contacts.map(({ name, value, href }) => (
              <a
                key={name}
                href={href}
                target={name === "Email" ? undefined : "_blank"}
                rel={name === "Email" ? undefined : "noopener noreferrer"}
              >
                <span className={styles.channel}>{name}</span>
                <span className={styles.address}>{value}</span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </a>
            ))}
          </address>
        )}
      </div>
    </div>
  );
}
