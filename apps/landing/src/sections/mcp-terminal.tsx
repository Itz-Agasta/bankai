import { AnimatedSpan, Terminal, TypingAnimation } from "@/components/ui/terminal";

const key = "text-white/45";
const str = "text-[#7ee2b0]";

function Line({ k, v, indent = 2 }: { k: string; v: string; indent?: number }) {
  return (
    <AnimatedSpan className="text-[12.5px]">
      <span style={{ paddingLeft: `${indent}ch` }}>
        <span className={key}>"{k}"</span>: <span className={str}>{v}</span>
      </span>
    </AnimatedSpan>
  );
}

// The real Claude Code run against Bankai's MCP server for GEN-1 (eval scenario s018).
export function McpTerminal() {
  return (
    <Terminal title="claude code · bankai mcp" className="text-left">
      <TypingAnimation duration={18} className="text-[12.5px] text-white">
        {'> claude -p "Check GEN-1 at PAD-A with the photos in alpha/site."'}
      </TypingAnimation>
      <AnimatedSpan className="text-[12.5px] text-white/60">
        <span>
          <span className="text-primary">●</span> bankai · verify_equipment
        </span>
      </AnimatedSpan>
      <AnimatedSpan className="text-[12.5px] text-white/35">{"  done in 13.3 s"}</AnimatedSpan>
      <AnimatedSpan className="text-[12.5px] text-white/60">{"{"}</AnimatedSpan>
      <Line k="status" v={'"flagged",'} />
      <AnimatedSpan className="text-[12.5px]">
        <span style={{ paddingLeft: "2ch" }}>
          <span className={key}>"install_readiness"</span>: {"{ "}
          <span className={key}>"status"</span>: <span className="text-flag">"blocked"</span>,{" "}
          <span className={key}>"blockers"</span>:{" "}
          <span className={str}>["location", "revision"]</span>
          {" },"}
        </span>
      </AnimatedSpan>
      <AnimatedSpan className="text-[12.5px] text-white/45">
        <span style={{ paddingLeft: "2ch" }}>"failing_checks": [</span>
      </AnimatedSpan>
      <Line k="location" v={'"belongs at PAD-B (E-201 rev C)"'} indent={4} />
      <Line k="cites" v={'["equipment_schedule.csv#GEN-1", "drawing:E-201@revC"]'} indent={6} />
      <Line
        k="revision"
        v={'"matches E-201 rev B, superseded on 2026-10-02 by rev C"'}
        indent={4}
      />
      <Line k="cites" v={'["drawing:E-201@revB", "drawing:E-201@revC"]'} indent={6} />
      <Line
        k="schedule_impact"
        v={'"5 activities blocked; Energization slips 2 days (range 1 to 4)"'}
        indent={4}
      />
      <Line
        k="cites"
        v={'["schedule_activity:A10", "A20", "A30", "A80", "A90", "C40"]'}
        indent={6}
      />
      <AnimatedSpan className="text-[12.5px] text-white/60">{"  ]\n}"}</AnimatedSpan>
    </Terminal>
  );
}
