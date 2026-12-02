import type { Verdict } from "@bankai/schemas";
import { Braces, Camera, FileText, Mic } from "lucide-react";
import { type ReactNode, useState } from "react";
import { Link } from "wouter";
import { formatConf, headline, reasonText, statusView } from "@/lib/present";
import { cn } from "@/lib/utils";
import { IconTile } from "@/components/icon-tile";
import { toneText } from "@/components/state-icon";

function summary(v: Verdict): string | null {
  const fail = v.checks.find((c) => c.result === "fail");
  if (fail) return reasonText(fail.reason);
  if (v.retake_request)
    return `Retake the ${v.retake_request.region}: ${reasonText(v.retake_request.why)}.`;
  if (v.status === "needs_human") return "Bankai won't guess. A person should confirm this one.";
  return null;
}

function Action({
  label,
  icon,
  onClick,
  href,
}: {
  label: string;
  icon: ReactNode;
  onClick?: () => void;
  href?: string;
}) {
  const inner = (
    <>
      <span className="flex size-[52px] items-center justify-center rounded-full bg-well text-ink lg:size-auto lg:bg-transparent [&>svg]:lg:size-4">
        {icon}
      </span>
      {label}
    </>
  );
  const cls =
    "press flex flex-1 flex-col items-center gap-2 text-xs text-ink-2 lg:h-9 lg:flex-none lg:flex-row lg:gap-2 lg:rounded-full lg:bg-well lg:px-4 lg:text-[13px] lg:text-ink";
  return href ? (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

export function VerdictHero({
  verdict,
  onEvidence,
  aside,
}: {
  verdict: Verdict;
  onEvidence?: () => void;
  aside?: ReactNode;
}) {
  const s = statusView(verdict);
  const [copied, setCopied] = useState(false);
  const text = summary(verdict);
  const ic = "size-5";
  return (
    <section
      aria-label="Verdict"
      className="dark rounded-card bg-raised px-[18px] pb-5 pt-[18px] text-ink"
    >
      <div
        className={cn(
          aside &&
            "sm:grid sm:grid-cols-[minmax(0,1fr)_160px] sm:gap-5 lg:grid-cols-[minmax(0,1fr)_200px]",
        )}
      >
        <div>
          <div className="flex items-center gap-2.5">
            <IconTile tone={s.tone} size="sm" />
            <span className={cn("text-sm font-medium", toneText(s.tone))}>{s.word}</span>
            <span className="ml-auto font-mono text-xs text-faint">
              {formatConf(verdict.confidence)}
            </span>
          </div>
          <p className="mt-3.5 text-balance text-2xl font-semibold leading-tight tracking-[-0.02em]">
            {headline(verdict)}
          </p>
          {text ? <p className="mt-1.5 text-sm leading-normal text-muted">{text}</p> : null}
          {verdict.candidates.length > 1 ? (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="text-xs text-faint">Could be</span>
              {verdict.candidates.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-well px-2.5 py-1 font-mono text-xs text-ink-2"
                >
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        {aside ? <div className="hidden sm:block">{aside}</div> : null}
      </div>
      <div className="mb-4 mt-[18px] h-px bg-line" />
      <div className="flex lg:gap-2">
        {onEvidence ? (
          <Action
            label="Evidence"
            icon={<FileText className={ic} strokeWidth={1.8} />}
            onClick={onEvidence}
          />
        ) : null}
        {verdict.retake_request ? (
          <Action
            label="Retake"
            icon={<Camera className={ic} strokeWidth={1.8} />}
            href={`/capture?retake=${encodeURIComponent(verdict.retake_request.region)}`}
          />
        ) : (
          <Action
            label="New check"
            icon={<Camera className={ic} strokeWidth={1.8} />}
            href="/capture"
          />
        )}
        <Action label="Add note" icon={<Mic className={ic} strokeWidth={1.8} />} href="/notes" />
        <Action
          label={copied ? "Copied" : "JSON"}
          icon={<Braces className={ic} strokeWidth={1.8} />}
          onClick={() => {
            const copy = navigator.clipboard?.writeText(JSON.stringify(verdict, null, 2));
            void copy?.then(
              () => {
                navigator.vibrate?.(10);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              },
              () => undefined,
            );
          }}
        />
      </div>
    </section>
  );
}
