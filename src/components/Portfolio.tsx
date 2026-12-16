"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { home, isInfo, pathFor, sections, viewFromHash, type Section, type View } from "../lib/navigation";
import Home from "./Home";
import InfoSectionPanel from "./InfoPanel";
import Navigation from "./Navigation";
import Theatre from "./Theatre";

const ScreeningDialog = dynamic(() => import("./ScreeningDialog"));

function sectionOf(view: View): Section {
  return view.section === "reel" ? "home" : view.section;
}

function hasDialog(view: View) {
  return view.section === "reel" || (view.section === "portfolio" && Boolean(view.category));
}

function sectionTop(section: Section) {
  const element = document.getElementById(section);
  if (!element) return 0;
  const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
  return element.getBoundingClientRect().top + window.scrollY - margin;
}

function expandPanel(section: Section, origin: DOMRect) {
  const panel = document.querySelector<HTMLElement>(`[data-info-panel="${section}"]`);
  if (!panel) return;
  const target = panel.getBoundingClientRect();
  const dx = origin.x + origin.width / 2 - target.x - target.width / 2;
  const dy = origin.y + origin.height / 2 - target.y - target.height / 2;
  const transform = `translate(${dx}px, ${dy}px) scale(${origin.width / target.width}, ${origin.height / target.height})`;
  return panel.animate([{ transform, opacity: 0.32 }, { transform: "none", opacity: 1 }], {
    duration: 460, easing: "cubic-bezier(.22,.72,.16,1)",
  });
}

export default function Portfolio({ reelId }: { reelId?: string }) {
  const [view, setView] = useState<View>(home);
  const [reveal, setReveal] = useState(false);
  const current = useRef<View>(home);
  const aligned = useRef<{ top: number; moving: boolean } | null>(null);
  const expansion = useRef<Animation | undefined>(undefined);

  const apply = useCallback((next: View) => {
    current.current = next;
    setView(next);
  }, []);

  const visit = useCallback((next: View, mode: "push" | "replace" | "history" | "initial" = "push", fromNav = false) => {
    const previous = current.current;
    const before = pathFor(previous);
    const after = pathFor(next);
    if (before === after && mode === "history") return;
    const source = sectionOf(previous);
    const target = sectionOf(next);
    const openingFromPage = mode === "push" && hasDialog(next) && !hasDialog(previous);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pixel = fromNav && previous.section === "home" && next.section === "portfolio" && !reduced;
    const origin = mode === "push" && source === "home" && isInfo(target) && !reduced
      ? document.querySelector(`[data-portal="${target}"]`)?.getBoundingClientRect() : undefined;
    expansion.current?.cancel();

    // Store where a film was opened so Back returns to the same point in the room.
    const savedTop = mode === "history" ? window.history.state?.psScrollTop : undefined;
    if (mode === "push" && before !== after) {
      const returnPath = openingFromPage ? target : before;
      const returnUrl = returnPath === before ? window.location.href : `#${returnPath}`;
      window.history.replaceState({ psPreviousView: window.history.state?.psPreviousView, psScrollTop: window.scrollY }, "", returnUrl);
      window.history.pushState({ psPreviousView: returnPath }, "", `#${after}`);
    } else if (mode === "replace") {
      window.history.replaceState(null, "", `#${after}`);
    }

    apply(next);
    setReveal(pixel);
    const sameBackdrop = openingFromPage || (source === target && (hasDialog(previous) || hasDialog(next)));
    if (mode === "initial" || !sameBackdrop || typeof savedTop === "number") {
      const desired = typeof savedTop === "number" ? savedTop : sectionTop(target);
      const top = Math.max(0, Math.min(desired, document.documentElement.scrollHeight - window.innerHeight));
      const smooth = mode === "push" && !reduced && !pixel && !origin && !hasDialog(next) && Math.abs(top - window.scrollY) > 2;
      aligned.current = { top, moving: smooth };
      window.scrollTo({ top, behavior: smooth ? "smooth" : "instant" });
      if (origin) expansion.current = expandPanel(target, origin);
    }
    if (mode === "push" && !hasDialog(next)) {
      document.querySelector<HTMLElement>(`#${target} :is(h1, h2)`)?.focus({ preventScroll: true });
    }
  }, [apply]);

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    const elements = sections.map(id => document.getElementById(id)!);
    const homeSection = elements[0];
    const siteFrame = homeSection.closest<HTMLElement>(".site-frame")!;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const needsMotionSteps = !CSS.supports("animation-timeline: view()");
    const needsCameraTime = !CSS.supports("animation-timeline: scroll()");
    let lastMotionStep = -1;
    let cameraTravel = 0;
    let lastCameraTime = -1;
    let starts: number[] = [];
    let bottom = 0;
    let viewportHeight = 0;
    function measure() {
      starts = elements.map(element => window.scrollY + element.getBoundingClientRect().top);
      cameraTravel = homeSection.offsetHeight - homeSection.querySelector("section")!.offsetHeight;
      viewportHeight = window.innerHeight;
      bottom = document.documentElement.scrollHeight - viewportHeight;
    }
    function readScroll() {
      if (hasDialog(current.current)) return;
      const y = window.scrollY;
      const cameraProgress = cameraTravel > 0 ? Math.min(1, Math.max(0, y / cameraTravel)) : 0;
      siteFrame.toggleAttribute("data-camera-dark", !reduceMotion.matches && cameraProgress >= 0.71);
      if (needsCameraTime && !reduceMotion.matches) {
        const time = Math.round(cameraProgress * 1000);
        if (time !== lastCameraTime) {
          homeSection.style.setProperty("--camera-time", `-${time}ms`);
          lastCameraTime = time;
        }
      }
      // Older browsers interpolate between poses as the theatre enters.
      if (needsMotionSteps && !reduceMotion.matches && viewportHeight > 0) {
        const theatreTop = starts[1] - y;
        const step = Math.max(0, Math.min(4, Math.round(4 * (1 - theatreTop / viewportHeight))));
        if (step !== lastMotionStep) {
          elements[1].dataset.motionStep = String(step);
          lastMotionStep = step;
        }
      }
      if (aligned.current) {
        if (Math.abs(y - aligned.current.top) <= 2) {
          aligned.current.moving = false;
          return;
        }
        if (aligned.current.moving) return;
        aligned.current = null;
      }
      // Move the reading point from the top of the first screen to the bottom
      // of the last, so even short sections get a turn in the navigation.
      const readingPoint = bottom > 0 ? y + viewportHeight * y / bottom : 0;
      let section: Section = "home";
      for (let index = 1; index < starts.length; index++) {
        if (starts[index] > readingPoint) break;
        section = sections[index];
      }
      if (bottom > 0 && y >= bottom - 2) section = "contact";
      if (section === current.current.section) return;
      apply({ section });
      setReveal(false);
      window.history.replaceState(null, "", `#${section}`);
    }
    function release() {
      if (!hasDialog(current.current)) {
        aligned.current = null;
        expansion.current?.cancel();
      }
    }
    function releaseOnKey(event: KeyboardEvent) {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) release();
    }
    function onMotionPreference() {
      if (reduceMotion.matches) {
        expansion.current?.cancel();
        setReveal(false);
        if (aligned.current?.moving) window.scrollTo({ top: aligned.current.top, behavior: "instant" });
      }
      readScroll();
    }
    const onHistory = () => visit(viewFromHash(window.location.hash), "history");
    measure();
    if (window.location.hash) visit(viewFromHash(window.location.hash), "initial");
    else readScroll();
    const geometry = new ResizeObserver(() => { measure(); readScroll(); });
    elements.forEach(element => geometry.observe(element));
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchstart", release, { passive: true });
    window.addEventListener("pointerdown", release, { passive: true });
    window.addEventListener("keydown", releaseOnKey);
    reduceMotion.addEventListener("change", onMotionPreference);
    window.addEventListener("popstate", onHistory);
    window.addEventListener("hashchange", onHistory);
    return () => {
      geometry.disconnect();
      expansion.current?.cancel();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchstart", release);
      window.removeEventListener("pointerdown", release);
      window.removeEventListener("keydown", releaseOnKey);
      reduceMotion.removeEventListener("change", onMotionPreference);
      window.removeEventListener("popstate", onHistory);
      window.removeEventListener("hashchange", onHistory);
      window.history.scrollRestoration = previousRestoration;
    };
  }, [apply, visit]);

  function closeScreening() {
    let parent = home;
    if (view.section === "portfolio") {
      parent = view.videoId ? { section: "portfolio", category: view.category } : { section: "portfolio" };
    }
    if (window.history.state?.psPreviousView === pathFor(parent)) window.history.back();
    else visit(parent, "replace");
  }

  const portfolio = view.section === "portfolio";
  const active = sectionOf(view);
  return (
    <div className="site-frame" data-view={view.section} data-tone={portfolio ? "dark" : "light"}>
      <a className="skip-link" href="#content" onClick={(event) => {
        event.preventDefault();
        document.getElementById("content")?.focus();
      }}>Skip to content</a>
      <Navigation active={active} onNavigate={(section, fromNav) => visit({ section }, "push", fromNav)} />
      <main id="content" tabIndex={-1} className="stage">
        <div id="home" data-section="home" className="home-scene">
          <Home onExplore={() => visit({ section: "portfolio" })} onReel={() => visit({ section: "reel" })} />
        </div>
        <Theatre reveal={reveal} onRevealEnd={() => setReveal(false)}
          onCategory={category => visit({ section: "portfolio", category })} />
        {sections.filter(isInfo).map(section => (
          <section key={section} id={section} data-section={section} aria-labelledby={`${section}-heading`} className="reading-section">
            <InfoSectionPanel section={section} />
          </section>
        ))}
      </main>
      {hasDialog(view) && (
        <ScreeningDialog
          category={portfolio ? view.category : undefined}
          videoId={portfolio ? view.videoId : undefined}
          isReel={view.section === "reel"}
          reelId={reelId}
          onSelect={videoId => { if (portfolio) visit({ ...view, videoId }); }}
          onClose={closeScreening}
          onBrowse={() => visit({ section: "portfolio", category: "cinematic-cuts" })}
        />
      )}
    </div>
  );
}
