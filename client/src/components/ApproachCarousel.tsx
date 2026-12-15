import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { campusPhoto, libraryPhoto } from "../lib/responsive-images";

const slides = [
  { title: "Foundational before advanced", copy: "Build understanding before asking anyone to participate.", image: campusPhoto },
  { title: "Honest about risks", copy: "Make digital safety and critical thinking part of every lesson.", image: { src: "/media/initiatives/web3-on-campus/DSC_5591.JPG", width: 6016, height: 4000 } },
  { title: "Designed for real access", copy: "Keep learning useful even when connectivity is inconsistent.", image: libraryPhoto },
];

const SLIDE_DURATION = 8000;
const AUTOPLAY_VISIBLE_RATIO = 0.4;

export function ApproachCarousel() {
  const [active, setActive] = useState(0);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [inView, setInView] = useState(false);
  const [focusInside, setFocusInside] = useState(false);
  const [documentHidden, setDocumentHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [direction, setDirection] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const elapsedRef = useRef(0);
  const slide = slides[active];

  // Media queries and document state are read in effects only, so server rendering and hydration stay in sync.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const sync = () => setDocumentHidden(document.hidden);
    sync();
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  // Autoplay is a first-view affordance: it only runs while the carousel is actually on screen.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        setInView(entry.intersectionRatio >= AUTOPLAY_VISIBLE_RATIO);
      },
      { threshold: [0, AUTOPLAY_VISIBLE_RATIO] },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const autoplayRunning = !hasInteracted && inView && !focusInside && !documentHidden && !reducedMotion;

  useEffect(() => {
    if (!autoplayRunning) return;
    if (progressRef.current) progressRef.current.style.width = `${(elapsedRef.current / SLIDE_DURATION) * 100}%`;
    let frame = 0;
    const startedAt = performance.now() - elapsedRef.current;
    const tick = (now: number) => {
      const elapsed = now - startedAt;
      if (elapsed >= SLIDE_DURATION) {
        elapsedRef.current = 0;
        setActive((index) => (index + 1) % slides.length);
        return;
      }
      elapsedRef.current = elapsed;
      if (progressRef.current) progressRef.current.style.width = `${(elapsed / SLIDE_DURATION) * 100}%`;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [autoplayRunning, active]);

  // Any manual navigation hands control to the visitor for the rest of the mount.
  const goTo = (index: number, nextDirection: number) => {
    setDirection(nextDirection);
    setActive(index);
    setHasInteracted(true);
  };

  return (
    <section
      ref={sectionRef}
      className={`approach-carousel${hasInteracted ? " is-manual" : ""}`}
      id="approach"
      aria-label="Our approach"
      aria-roledescription="carousel"
      onFocusCapture={() => setFocusInside(true)}
      onBlurCapture={(event) => {
        const next = event.relatedTarget as Node | null;
        if (!next || !event.currentTarget.contains(next)) setFocusInside(false);
      }}
    >
      <img key={active} className="approach-background" {...slide.image} sizes="100vw" alt="" loading="lazy" decoding="async" />
      <div className="approach-vignette" aria-hidden="true" />
      <div className="container approach-carousel-inner">
        <div className="chapter-label chapter-label-light"><span className="chapter-dot" /> Our approach</div>
        <h2>Start with the person.<br />Then introduce the protocol.</h2>
        <div aria-live={autoplayRunning ? "off" : "polite"} aria-atomic="true">
          <div key={active} className="approach-slide" style={{ "--slide-x": direction > 0 ? "28px" : "-28px" } as CSSProperties} role="group" aria-roledescription="slide" aria-label={`${active + 1} of ${slides.length}`}>
            <h3>{slide.title}</h3><p>{slide.copy}</p>
          </div>
        </div>
        <div className="approach-controls" role="group" aria-label="Choose an approach slide">
          {slides.map((item, index) => (
            <button key={item.title} type="button" aria-pressed={index === active} onClick={() => goTo(index, index >= active ? 1 : -1)}>
              {index === active && autoplayRunning ? <span ref={progressRef} className="approach-progress" aria-hidden="true" /> : null}
              <strong>{String(index + 1).padStart(2, "0")}</strong><span>{item.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="approach-nav">
        <button type="button" aria-label="Previous approach slide" onClick={() => goTo((active + slides.length - 1) % slides.length, -1)}><ChevronLeft aria-hidden="true" /></button>
        <button type="button" aria-label="Next approach slide" onClick={() => goTo((active + 1) % slides.length, 1)}><ChevronRight aria-hidden="true" /></button>
      </div>
    </section>
  );
}
