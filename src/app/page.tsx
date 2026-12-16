import Image from "next/image";

export default function Home() {
  return (
    <div className="preview">
      <header className="masthead">
        <span className="wordmark">
          Pranav Sakhare <sup aria-hidden="true">°</sup>
        </span>
        <a className="reference-link" href="/assets/references/homepage-reference.png">
          Design reference <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main className="cover">
        <div className="intro">
          <h1>
            Turn thoughts
            <em>into process.</em>
          </h1>
          <p>Video editor &amp; motion designer, crafting ideas into engaging stories.</p>
        </div>
        <div className="portrait-frame">
          <Image
            className="portrait"
            src="/assets/references/pranav-portrait.jpeg"
            alt="Pranav Sakhare wearing dark sunglasses and a black turtleneck"
            width={1045}
            height={1280}
            sizes="(max-width: 640px) 115vw, (max-width: 1000px) 75vw, 55vw"
            preload
          />
        </div>
      </main>
    </div>
  );
}
