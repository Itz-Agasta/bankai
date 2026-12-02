import { Route, Switch } from "wouter";
import { ConnectionBadge } from "./components/connection-badge";
import { CaptureScreen } from "./screens/capture";
import { DeskScreen } from "./screens/desk";
import { NoteRecordScreen, NoteScreen } from "./screens/note";
import { VerdictScreen } from "./screens/verdict";
import { WalkScreen } from "./screens/walk";

function Placeholder({ name }: { name: string }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-4 p-4">
      <header className="flex items-center justify-between">
        <span className="font-mono text-[13px] text-muted">bankai</span>
        <ConnectionBadge />
      </header>
      <h1 className="text-[28px] font-medium tracking-[-0.02em]">{name}</h1>
    </main>
  );
}

export function App() {
  return (
    <Switch>
      <Route path="/" component={WalkScreen} />
      <Route path="/capture" component={CaptureScreen} />
      <Route path="/v/:id" component={VerdictScreen} />
      <Route path="/notes" component={NoteRecordScreen} />
      <Route path="/notes/:id" component={NoteScreen} />
      <Route path="/desk/:id?" component={DeskScreen} />
      <Route>{() => <Placeholder name="Not found" />}</Route>
    </Switch>
  );
}
