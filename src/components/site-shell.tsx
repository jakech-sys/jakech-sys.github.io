import { BrandLockup } from "./profile-presentation";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Github, Linkedin, Menu, X, ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeControl } from "./theme-control";
import { profile } from "@/config/profile";
import { getCollection } from "@/lib/content";

type NavigationItem = {
  href: string;
  label: string;
  section?: string;
  route?: string;
  visible: boolean;
};

const navItems: NavigationItem[] = [
  { href: "/#home", label: "Home", section: "home", visible: true },
  { href: "/#about", label: "About", section: "about", route: "/about", visible: true },
  {
    href: "/#projects",
    label: "Projects",
    section: "projects",
    route: "/projects",
    visible: getCollection("projects").length > 0,
  },
  {
    href: "/#technical-focus",
    label: "Focus",
    section: "technical-focus",
    visible: true,
  },
  { href: "/#resume", label: "Résumé", section: "resume", route: "/resume", visible: true },
  { href: "/#contact", label: "Contact", section: "contact", route: "/contact", visible: true },
  {
    href: "/labs/",
    label: "Labs",
    route: "/labs",
    visible: getCollection("labs").length > 0,
  },
  {
    href: "/notes/",
    label: "Engineering Notes",
    route: "/notes",
    visible: getCollection("notes").length > 0,
  },
] as const;
export function SocialLinks() {
  return (
    <>
      <Button variant="ghost" size="icon" asChild>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          title="GitHub"
        >
          <Github />
        </a>
      </Button>
      <Button variant="ghost" size="icon" asChild>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          title="LinkedIn"
        >
          <Linkedin />
        </a>
      </Button>
    </>
  );
}
export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const hash = useRouterState({ select: (state) => state.location.hash });
  useEffect(() => {
    setOpen(false);
  }, [hash, pathname]);
  useEffect(() => {
    if (pathname !== "/") {
      setActiveSection("");
      return;
    }

    const sections = navItems
      .filter((item): item is NavigationItem & { section: string } => Boolean(item.section))
      .map((item) => document.getElementById(item.section))
      .filter((section): section is HTMLElement => section !== null);
    const setFromHash = () => {
      const id = window.location.hash.slice(1);
      if (sections.some((section) => section.id === id)) setActiveSection(id);
    };
    setFromHash();

    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      () => {
        const marker = 150;
        const current =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
            ? sections[sections.length - 1]
            : (sections.find((section) => {
                const bounds = section.getBoundingClientRect();
                return bounds.top <= marker && bounds.bottom > marker;
              }) ??
              [...sections].sort(
                (a, b) =>
                  Math.abs(a.getBoundingClientRect().top - marker) -
                  Math.abs(b.getBoundingClientRect().top - marker),
              )[0]);
        if (current) setActiveSection(current.id);
      },
      { rootMargin: "-90px 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    window.addEventListener("hashchange", setFromHash);
    window.addEventListener("popstate", setFromHash);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", setFromHash);
      window.removeEventListener("popstate", setFromHash);
    };
  }, [hash, pathname]);
  useEffect(() => {
    if (!open) return;
    const listener = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, [open]);
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 901px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);
  function onNavigationClick() {
    setOpen(false);
  }
  function isActive(item: NavigationItem) {
    return (
      (pathname === "/" && item.section === activeSection) ||
      pathname.startsWith(item.route ?? "\0")
    );
  }
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-container header-inner">
          <Link to="/" className="brand" aria-label={`${profile.name} home`}>
            <BrandLockup className="brand-lockup" />
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems
              .filter((item) => item.visible)
              .map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`nav-link${isActive(item) ? " active" : ""}`}
                  aria-current={isActive(item) ? "location" : undefined}
                  onClick={onNavigationClick}
                >
                  {item.label}
                </a>
              ))}
          </nav>
          <div className="header-tools">
            <span className="header-socials">
              <SocialLinks />
            </span>
            <span className="tool-divider" />
            <ThemeControl />
            <Button
              ref={menuButton}
              className="mobile-menu-toggle"
              variant="ghost"
              size="icon"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        {open && (
          <nav
            id="mobile-navigation"
            className="mobile-nav site-container"
            aria-label="Mobile navigation"
          >
            {navItems
              .filter((item) => item.visible)
              .map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`mobile-nav-link${isActive(item) ? " active" : ""}`}
                  aria-current={isActive(item) ? "location" : undefined}
                  onClick={onNavigationClick}
                >
                  {item.label}
                  {item.section ? <ArrowUpRight size={16} /> : null}
                </a>
              ))}
            <div className="flex gap-2 py-3">
              <SocialLinks />
            </div>
          </nav>
        )}
      </header>
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <footer className="site-footer">
        <div className="site-container footer-top">
          <div>
            <Link to="/" className="footer-name">
              {profile.name}
            </Link>
            <p>{profile.headline}</p>
          </div>
          <div className="footer-location">
            <MapPin size={14} />
            {profile.location}
            <span className="footer-socials">
              <SocialLinks />
            </span>
          </div>
        </div>
        <div className="site-container footer-bottom">
          <span>
            © {new Date().getFullYear()} {profile.name} · All rights reserved
          </span>
          <span>MSIT · Carnegie Mellon University Africa</span>
        </div>
      </footer>
    </div>
  );
}
