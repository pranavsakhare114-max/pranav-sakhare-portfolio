import { getImageProps } from "next/image";
import { categories } from "../lib/projects";
import styles from "./home.module.css";

type HomeProps = {
  onExplore: () => void;
  onReel: () => void;
};

const projectCount = categories.reduce((sum, category) => sum + category.projects.length, 0);

export default function Home({ onExplore, onReel }: HomeProps) {
  const { props: phonePortrait } = getImageProps({
    src: "/assets/references/pranav-portrait.jpeg",
    width: 1045,
    height: 1280,
    sizes: "110vw",
    alt: "Pranav Sakhare wearing dark sunglasses and a black turtleneck",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <section className={styles.scene} aria-labelledby="home-headline">
      <div className={styles.frames} aria-hidden="true">
        <span data-portal="about" />
        <span />
        <span data-portal="experience" />
        <span />
        <span data-portal="contact" />
        <span />
        <span />
        <span />
      </div>

      <div className={styles.intro}>
        <h1 className={styles.headline} id="home-headline" tabIndex={-1}>
          Turn thoughts <em>into process.</em>
        </h1>
        <p>Video editor &amp; motion designer, crafting ideas <span>into engaging stories.</span></p>
        <div className={styles.actions}>
          <button className={styles.explore} type="button" onClick={onExplore}>
            Explore My Work <span aria-hidden="true">↓</span>
          </button>
          <button className={styles.reel} type="button" onClick={onReel}>
            <span className={styles.play} aria-hidden="true" />
            Watch Reel
          </button>
        </div>
      </div>

      <div className={styles.portraitFrame}>
        <picture>
          <source
            media="(min-width: 46.0625rem), (max-height: 40rem) and (orientation: portrait), (min-width: 32rem) and (max-height: 33rem) and (orientation: landscape)"
            srcSet="/assets/home/portrait-wide.webp"
            width={714}
            height={543}
          />
          <img {...phonePortrait} className={styles.portrait} />
        </picture>
      </div>

      <div className={styles.collection}>
        <p>{projectCount} projects<br />across {categories.length} categories.</p>
        <div className={styles.timeline} aria-hidden="true">
          <span /><span /><span /><span />
        </div>
      </div>
      <a className={styles.social} href="https://www.instagram.com/p.r.n.av/" target="_blank" rel="noreferrer" aria-label="Pranav on Instagram, opens in a new tab">
        <span className={styles.spark} aria-hidden="true">✦</span>
        <span>Instagram <span aria-hidden="true">↗</span></span>
        <span className={styles.handle}>p.r.n.av</span>
      </a>
    </section>
  );
}
