import { BrandMark } from "./profile-presentation";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Github, Linkedin, Menu, X, ArrowUpRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeControl } from "./theme-control";
import { profile } from "@/config/profile";
import { getCollection } from "@/lib/content";

const navItems = [
  { to: "/", label: "Home", visible: true },
  { to: "/about/", label: "About", visible: true },
  { to: "/projects/", label: "Projects", visible: getCollection("projects").length > 0 },
  { to: "/labs/", label: "Engineering Lab", visible: getCollection("labs").length > 0 },
  { to: "/notes/", label: "Engineering Notes", visible: getCollection("notes").length > 0 },
  { to: "/resume/", label: "Résumé", visible: true },
  { to: "/contact/", label: "Contact", visible: true },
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
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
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
    const desktop = window.matchMedia("(min-width: 761px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="site-container header-inner">
          <Link to="/" className="brand" aria-label={`${profile.name} home`}>
            <span className="monogram">
              <BrandMark />
            </span>
            <span className="brand-name">
              {profile.name.toUpperCase()}
              <span>ENGINEERING PORTFOLIO</span>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems
              .filter((item) => item.visible)
              .map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "nav-link active" }}
                  inactiveProps={{ className: "nav-link" }}
                >
                  {item.label}
                </Link>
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
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: item.to === "/" }}
                  activeProps={{ className: "mobile-nav-link active" }}
                  inactiveProps={{ className: "mobile-nav-link" }}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                  <ArrowUpRight size={16} />
                </Link>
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
              <span className="text-primary">.</span>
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
            © {new Date().getFullYear()} {profile.name}
          </span>
          <span>Thoughtful systems. Continuous learning.</span>
        </div>
      </footer>
    </div>
  );
}
