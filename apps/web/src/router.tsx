/**
 * THESIS: A commissioning sheet with a camera cut into it, not a generic scanner dashboard.
 * OWN-WORLD: Inspection paper, charcoal ink, cobalt actions, and explicit evidence states.
 * STORY: Pick the work, capture evidence, submit, and understand the verdict in one route.
 * FIRST VIEWPORT: Active project, one dominant scan action, voice capture, and the privacy rule.
 * FORM: Commissioning inspection sheet on a swept work surface. Seed 5a41dcda.
 */
import { Outlet, createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { CapturePage, captureSearchSchema } from "./pages/CapturePage";
import { HomePage } from "./pages/HomePage";

function RootLayout() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Outlet />
    </div>
  );
}

const rootRoute = createRootRoute({ component: RootLayout });

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const captureRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/capture",
  validateSearch: captureSearchSchema,
  component: CapturePage,
});

const routeTree = rootRoute.addChildren([homeRoute, captureRoute]);

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
