import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router";
import { ArrowRight, Menu, X } from "lucide-react";
import { siteNav, type SiteNavItem } from "../nav";
import { brandBanner } from "../lib/responsive-images";
import { useScrolledHeader } from "../hooks/useScrolledHeader";

export function SiteHeader({ variant = "solid" }: { variant?: "overlay" | "solid" }) {
  const location = useLocation();
  const isScrolled = useScrolledHeader();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Close the panel whenever the route changes.
  useEffect(() => setOpen(false), [location.pathname]);

  // Escape closes the panel and returns focus to the trigger.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  // A pointer outside the header dismisses the open panel.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!(event.target instanceof Node)) return;
      if (!headerRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const isActive = (item: SiteNavItem) =>
    item.match === "exact"
      ? location.pathname === item.to
      : location.pathname === item.to || location.pathname.startsWith(`${item.to}/`);

  return (
    <header ref={headerRef} className={`site-header ${variant === "overlay" ? "site-header-home" : "site-header-solid"} ${isScrolled ? "is-scrolled" : ""}`}>
      <div className="container nav-inner">
        <Link to="/" className="brand-lockup" aria-label="Cryptita Plays home">
          <img {...brandBanner} alt="Cryptita Plays" className="brand-logo" />
        </Link>
        {/* Trigger precedes the panel in DOM so Tab enters the open menu; CSS keeps the visual order. */}
        <button
          ref={triggerRef}
          type="button"
          className="menu-trigger"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="site-nav"
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="site-nav" className={`desktop-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
          {siteNav.map((item) => (
            <Link key={item.to} to={item.to} aria-current={isActive(item) ? "page" : undefined} onClick={() => setOpen(false)}>
              {item.label}
            </Link>
          ))}
          <Link to="/contact" className="nav-donate" aria-current={location.pathname === "/contact" ? "page" : undefined} onClick={() => setOpen(false)}>
            Contact us <ArrowRight aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
