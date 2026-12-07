import { createRoot } from "react-dom/client";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";
import { Footer, Header } from "@/components/site";
import { LandingPage, NotFoundPage } from "@/LandingPage";
import { useSmoothScroll } from "@/lib/smooth-scroll";
import "@/fonts.css";
import "@fontsource-variable/geist-mono/wght.css";
import "@/styles.css";

function SiteLayout() {
  useSmoothScroll();

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
}

const rootRoute = createRootRoute({
  component: SiteLayout,
  notFoundComponent: NotFoundPage,
});
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: LandingPage,
});
const errorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/404",
  component: NotFoundPage,
});

const router = createRouter({
  routeTree: rootRoute.addChildren([homeRoute, errorRoute]),
  scrollRestoration: true,
  defaultHashScrollIntoView: { block: "start" },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

createRoot(document.getElementById("root")!).render(<RouterProvider router={router} />);
