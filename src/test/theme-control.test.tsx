import { act, fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ThemeControl } from "@/components/theme-control";

let systemDark = false;
let changeListener: (() => void) | undefined;
beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  systemDark = false;
  changeListener = undefined;
  vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
    get matches() {
      return systemDark;
    },
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: (_event: string, listener: unknown) => {
      if (typeof listener === "function")
        changeListener = () =>
          listener.call(window.matchMedia(query), new Event("change") as MediaQueryListEvent);
    },
    removeEventListener: vi.fn(),
    dispatchEvent: () => true,
  }));
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});
describe("Visitor theme preference", () => {
  it("honors a dark system preference without a saved selection", () => {
    systemDark = true;
    render(<ThemeControl />);
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
  it("honors a saved light selection over a dark system preference", () => {
    systemDark = true;
    localStorage.setItem("ja-theme", "light");
    render(<ThemeControl />);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
  });
  it("persists a manually selected theme and ignores later system changes", () => {
    render(<ThemeControl />);
    fireEvent.click(screen.getByRole("button", { name: "Switch to dark mode" }));
    expect(localStorage.getItem("ja-theme")).toBe("dark");
    act(() => {
      systemDark = false;
      changeListener?.();
    });
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
  it("follows system changes when no manual preference is set", () => {
    render(<ThemeControl />);
    act(() => {
      systemDark = true;
      changeListener?.();
    });
    expect(document.documentElement.classList.contains("dark")).toBe(true);
  });
});
