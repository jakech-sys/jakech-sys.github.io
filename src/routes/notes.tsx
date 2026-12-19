import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/notes")({ component: Layout });
function Layout() {
  return <Outlet />;
}
