import { ChevronLeft } from "lucide-react";
import type { ReactNode } from "react";
import { useLocation } from "wouter";
import { hasInAppHistory } from "@/lib/nav";

export function Page({
  title,
  back,
  meta,
  children,
  footer,
}: {
  title: ReactNode;
  back?: string;
  meta?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const [, navigate] = useLocation();
  return (
    <div className="mx-auto flex min-h-dvh max-w-md flex-col px-4 pb-[calc(env(safe-area-inset-bottom,0px)+120px)] pt-[env(safe-area-inset-top,0px)]">
      <div className="flex h-14 items-center justify-between pt-1.5">
        {back ? (
          <button
            type="button"
            aria-label="Back"
            onClick={() => (hasInAppHistory() ? history.back() : navigate(back))}
            className="press flex size-10 items-center justify-center rounded-full bg-surface text-ink"
          >
            <ChevronLeft className="size-[18px]" strokeWidth={2} />
          </button>
        ) : (
          <span />
        )}
        {meta ? <span className="text-[13px] text-muted">{meta}</span> : null}
      </div>
      <h1 className="mb-4 mt-1.5 text-[34px] font-semibold leading-[1.1] tracking-[-0.025em]">
        {title}
      </h1>
      <div className="flex flex-col gap-3">{children}</div>
      {footer ? (
        <div className="fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom,0px)+92px)] z-30 mx-auto flex max-w-md gap-2 px-4">
          {footer}
        </div>
      ) : null}
    </div>
  );
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <h2 className="mx-1 mb-0.5 mt-4 text-[15px] font-medium text-ink-2">{children}</h2>;
}
