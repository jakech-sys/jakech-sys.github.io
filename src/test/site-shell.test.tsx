import { act, fireEvent, render, screen, within, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { SiteShell } from "@/components/site-shell";

const routerPath = vi.hoisted(() => ({ value: "/about" }));

vi.mock("@tanstack/react-router", () => ({
  useRouterState: () => routerPath.value,
  Link: ({
    to,
    children,
    ...props
  }: AnchorHTMLAttributes<HTMLAnchorElement> & {
    to: string;
    children: ReactNode;
    activeOptions?: unknown;
    activeProps?: { className: string };
    inactiveProps?: { className: string };
  }) => {
    const { activeOptions, activeProps, inactiveProps, ...anchorProps } = props;
    return (
      <a {...anchorProps} href={to}>
        {children}
      </a>
    );
  },
}));

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  routerPath.value = "/about";
});

describe("Mobile navigation", () => {
  it("returns keyboard focus to the menu button when Escape closes navigation", () => {
    render(
      <SiteShell>
        <h1>Profile</h1>
      </SiteShell>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    const navigation = screen.getByRole("navigation", { name: "Mobile navigation" });
    within(navigation)
      .getByRole("link", { name: /^About$/ })
      .focus();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Open navigation" })).toHaveFocus();
  });

  it("closes an open menu when switching to the desktop layout", () => {
    const desktop = new EventTarget();
    Object.assign(desktop, { matches: false, media: "(min-width: 901px)" });
    const matchMedia = window.matchMedia;
    vi.spyOn(window, "matchMedia").mockImplementation((query) =>
      query === "(min-width: 901px)" ? (desktop as MediaQueryList) : matchMedia(query),
    );
    render(
      <SiteShell>
        <h1>Profile</h1>
      </SiteShell>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    Object.assign(desktop, { matches: true });
    act(() => desktop.dispatchEvent(new Event("change")));
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
  });

  it("uses homepage anchors and closes the mobile menu after selection", () => {
    routerPath.value = "/";
    render(
      <SiteShell>
        <h1>Profile</h1>
      </SiteShell>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Open navigation" }));
    const navigation = screen.getByRole("navigation", { name: "Mobile navigation" });
    const projects = within(navigation).getByRole("link", { name: "Projects" });
    expect(projects).toHaveAttribute("href", "/#projects");
    fireEvent.click(projects);
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
  });
});
