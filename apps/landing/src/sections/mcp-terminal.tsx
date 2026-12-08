import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/ui/terminal";

const key = "text-white/45";
const str = "text-[#7ee2b0]";

function Line({ k, v, indent = 2 }: { k: string; v: string; indent?: number }) {
  return (
    <AnimatedSpan className="text-[11px] sm:text-[12.5px]">
      <span style={{ paddingLeft: `${indent}ch` }}>
        <span className={key}>"{k}"</span>: <span className={str}>{v}</span>
      </span>
    </AnimatedSpan>
  );
}

// A failing check, condensed from the real run: result, range and full citation objects are cut to fit.
function Check({
  name,
  reason,
  citations,
  last = false,
}: {
  name: string;
  reason: string;
  citations: string;
  last?: boolean;
}) {
  return (
    <AnimatedSpan className="text-[11px] sm:text-[12.5px]">
      <span style={{ paddingLeft: "4ch" }}>
        {"{ "}
        <span className={key}>"name"</span>: <span className={str}>"{name}"</span>,
      </span>
      <span style={{ paddingLeft: "6ch" }}>
        <span className={key}>"reason"</span>: <span className={str}>"{reason}"</span>,
      </span>
      <span style={{ paddingLeft: "6ch" }}>
        <span className={key}>"citations"</span>: <span className={str}>[{citations}]</span>
        {last ? " }" : " },"}
      </span>
    </AnimatedSpan>
  );
}

// The real Claude Code run against Bankai's MCP server for GEN-1 (eval scenario s018).
export function McpTerminal() {
  return (
    <Terminal title="claude code · bankai mcp" className="text-left">
      <TypingAnimation duration={18} className="text-[11px] sm:text-[12.5px] text-white">
        {'> claude -p "Check GEN-1 at PAD-A with the photos in alpha/site."'}
      </TypingAnimation>
      <AnimatedSpan className="text-[11px] sm:text-[12.5px] text-white/60">
        <span>
          <span className="text-primary">●</span> bankai · verify_equipment
        </span>
      </AnimatedSpan>
      <AnimatedSpan className="text-[11px] sm:text-[12.5px] text-white/35">
        {"  done in 13.3 s"}
      </AnimatedSpan>
      <AnimatedSpan className="text-[11px] sm:text-[12.5px] text-white/60">{"{"}</AnimatedSpan>
      <Line k="status" v={'"flagged",'} />
      <AnimatedSpan className="text-[11px] sm:text-[12.5px]">
        <span style={{ paddingLeft: "2ch" }}>
          <span className={key}>"install_readiness"</span>: {"{ "}
          <span className={key}>"status"</span>: <span className="text-flag">"blocked"</span>,{" "}
          <span className={key}>"blockers"</span>:{" "}
          <span className={str}>["location", "revision"]</span>
          {" },"}
        </span>
      </AnimatedSpan>
      <AnimatedSpan className="text-[11px] sm:text-[12.5px] text-white/45">
        <span style={{ paddingLeft: "2ch" }}>"checks": [</span>
      </AnimatedSpan>
      <Check
        name="location"
        reason="belongs at PAD-B (E-201 rev C)"
        citations='"equipment_schedule.csv#GEN-1", "drawing:E-201@revC"'
      />
      <Check
        name="revision"
        reason="matches E-201 rev B, superseded on 2026-10-02 by rev C"
        citations='"drawing:E-201@revB", "drawing:E-201@revC"'
      />
      <Check
        name="schedule_impact"
        reason="5 activities blocked; Energization slips 2 days (range 1 to 4)"
        citations='"schedule_activity:A10", "A20", "A30", "A80", "A90", "C40"'
        last
      />
      <AnimatedSpan className="text-[11px] sm:text-[12.5px] text-white/60">{"  ]\n}"}</AnimatedSpan>
    </Terminal>
  );
}
