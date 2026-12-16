"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { home, isInfo, pathFor, viewFromHash, type View } from "../lib/navigation";
import Home from "./Home";
import InfoPanel, { type InfoHandle } from "./InfoPanel";
import Navigation from "./Navigation";

const Theatre = dynamic(() => import("./Theatre"));
const ScreeningDialog = dynamic(() => import("./ScreeningDialog"));

export default function Portfolio({ reelId }: { reelId?: string }) {
  const [screen, setScreen] = useState({ view: home, entry: 0 });
  const [reveal, setReveal] = useState(false);
  const current = useRef<View>(home);
  const sequence = useRef(0);
  const homeExit = useRef<Animation | null>(null);
  const info = useRef<InfoHandle>(null);
  const infoOpener = useRef<HTMLElement | null>(null);
  const collapsing = useRef(false);
  const { view } = screen;

  const visit = useCallback(async (next: View, mode: "push" | "replace" | "history" = "push", fromNav = false) => {
    const entry = ++sequence.current;
    const previous = current.current;
    const before = pathFor(previous);
    const after = pathFor(next);
    homeExit.current?.cancel();
    homeExit.current = null;
    if (before === after && !collapsing.current) return;

    const pixel = fromNav && previous.section === "home" && next.section === "portfolio"
      && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (info.current) {
      collapsing.current = true;
      await info.current.collapse();
    } else if (pixel) {
      const scene = document.querySelector<HTMLElement>(".home-scene");
      homeExit.current = scene?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "both" }) ?? null;
      await homeExit.current?.finished.catch(() => {});
    }
    if (entry !== sequence.current) return;
    collapsing.current = false;
    if (before !== after && mode === "push") {
      window.history.pushState({ psPreviousView: before }, "", `#${after}`);
    } else if (mode === "replace") {
      window.history.replaceState(null, "", `#${after}`);
    }
    if (isInfo(next.section) && document.activeElement instanceof HTMLElement) {
      infoOpener.current = document.activeElement;
    }
    current.current = next;
    setReveal(pixel);
    setScreen({ view: next, entry });
    window.scrollTo(0, 0);

    if (isInfo(previous.section) && !isInfo(next.section)) {
      window.requestAnimationFrame(() => {
        if (entry !== sequence.current) return;
        const opener = infoOpener.current;
        const focus = opener?.isConnected ? opener : document.querySelector<HTMLElement>(".section-nav [aria-current]");
        focus?.focus({ preventScroll: true });
      });
    }
  }, []);

  useEffect(() => {
    const fromUrl = () => { void visit(viewFromHash(window.location.hash), "history"); };
    fromUrl();
    window.addEventListener("popstate", fromUrl);
    window.addEventListener("hashchange", fromUrl);
    return () => {
      ++sequence.current;
      homeExit.current?.cancel();
      window.removeEventListener("popstate", fromUrl);
      window.removeEventListener("hashchange", fromUrl);
    };
  }, [visit]);

  function back() {
    const previous = window.history.state?.psPreviousView;
    let parent = home;
    if (view.section === "portfolio") {
      parent = view.videoId ? { section: "portfolio", category: view.category } : { section: "portfolio" };
    } else if (isInfo(view.section) && typeof previous === "string") {
      parent = viewFromHash(previous);
    }
    if (previous === pathFor(parent)) window.history.back();
    else void visit(parent, "replace");
  }

  const portfolio = view.section === "portfolio";
  const reel = view.section === "reel";
  const active = view.section === "reel" ? "home" : view.section;
  return (
    <div className="site-frame" data-view={view.section} data-tone={portfolio ? "dark" : "light"}
      onKeyDown={(event) => { if (event.key === "Escape" && isInfo(view.section)) back(); }}>
      <a className="skip-link" href="#content" onClick={(event) => {
        event.preventDefault();
        document.getElementById("content")?.focus();
      }}>Skip to content</a>
      <Navigation active={active} onNavigate={(section, fromNav) => void visit({ section }, "push", fromNav)} />
      <main id="content" tabIndex={-1} className="stage">
        {portfolio ? (
          <Theatre
            imageUrl="/assets/theatre.webp"
            reveal={reveal}
            onRevealEnd={() => setReveal(false)}
            onCategory={(category) => void visit({ section: "portfolio", category })}
          />
        ) : (
          <div className="home-scene" inert={isInfo(view.section)}>
            <Home onExplore={() => void visit({ section: "portfolio" })} onReel={() => void visit({ section: "reel" })} />
          </div>
        )}
        {isInfo(view.section) && <InfoPanel key={screen.entry} ref={info} section={view.section} onBack={back} />}
        {((portfolio && view.category) || reel) && (
          <ScreeningDialog
            category={portfolio ? view.category : undefined}
            videoId={portfolio ? view.videoId : undefined}
            isReel={reel}
            reelId={reelId}
            onSelect={(videoId) => { if (portfolio) void visit({ ...view, videoId }); }}
            onClose={back}
            onBrowse={() => void visit({ section: "portfolio", category: "cinematic-cuts" })}
          />
        )}
      </main>
    </div>
  );
}
