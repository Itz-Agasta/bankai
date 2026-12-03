import { lazy, Suspense } from "react";
import { Route, Switch, useLocation } from "wouter";
import { StatusBanner } from "./components/status-banner";
import { useTrackNavigation } from "./lib/nav";
import { TabBar } from "./components/tab-bar";
import { CaptureScreen } from "./screens/capture";
import { DeskScreen } from "./screens/desk";
import { NoteRecordScreen, NoteScreen } from "./screens/note";
import { OpenScreen } from "./screens/open";
import { VerdictScreen } from "./screens/verdict";
import { WalkScreen } from "./screens/walk";

const LandingPage = lazy(() => import("./landing/LandingPage"));

function NotFound() {
  return <p className="p-6 text-sm text-muted">Nothing here.</p>;
}

export function App() {
  const [path] = useLocation();
  useTrackNavigation();
  if (path === "/" || path === "") {
    return (
      <Suspense fallback={null}>
        <LandingPage />
      </Suspense>
    );
  }

  return (
    <>
      <StatusBanner />
      <Switch>
        <Route path="/walk" component={WalkScreen} />
        <Route path="/capture" component={CaptureScreen} />
        <Route path="/v/:id" component={VerdictScreen} />
        <Route path="/notes" component={NoteRecordScreen} />
        <Route path="/notes/:id" component={NoteScreen} />
        <Route path="/open" component={OpenScreen} />
        <Route path="/desk/:id?" component={DeskScreen} />
        <Route component={NotFound} />
      </Switch>
      {path === "/desk" || path.startsWith("/desk/") ? null : <TabBar />}
    </>
  );
}
