import { appUrl, navigation, repository, videoUrl } from "@/content";

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M96 40H216V160H96Z M122 66V134H190V66Z M40 96H160V216H40Z"
      />
      <path fill="var(--color-primary)" d="M122 96H160V134H122Z" />
    </svg>
  );
}

export function Header() {
  return (
    <div className="sticky top-3 z-50 px-[max(4vw,16px)]">
      <nav
        aria-label="Main"
        className="mx-auto mt-3 flex h-14 max-w-[1180px] items-center justify-between gap-5 rounded-[14px] border border-line bg-[#0c0c0c]/70 pr-2.5 pl-4.5 backdrop-blur-xl"
      >
        <a href="#top" className="flex items-center gap-2.5 text-[15px] font-semibold">
          <Mark className="size-5" />
          Bankai
        </a>
        <div className="hidden gap-6 text-sm md:flex">
          {navigation.map(([label, id]) => (
            <a key={id} href={`#${id}`} className="text-muted-foreground hover:text-white">
              {label}
            </a>
          ))}
          <a href={repository} className="text-muted-foreground hover:text-white">
            GitHub
          </a>
        </div>
        <a href={appUrl} className="btn h-9 bg-white px-4 text-sm text-black hover:bg-white/90">
          Try the demo
        </a>
      </nav>
    </div>
  );
}

export function Closing() {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 [mask-image:radial-gradient(55%_65%_at_50%_100%,#000_20%,transparent_72%)] bg-[repeating-linear-gradient(90deg,rgb(62_207_142/0.0)_0px,rgb(62_207_142/0.55)_22px,rgb(62_207_142/0.05)_38px,rgb(62_207_142/0.0)_52px,rgb(62_207_142/0.35)_70px,rgb(62_207_142/0.0)_96px)] blur-[6px]"
      />
      <div className="page pt-28 pb-36 text-center">
        <h2 className="mx-auto max-w-[19ch] text-[clamp(36px,4.8vw,60px)] leading-[1.04] font-semibold tracking-[-0.045em]">
          Amber already hears the site. Now it can see it.
        </h2>
        <div className="mt-8 flex flex-wrap justify-center gap-2.5">
          <a className="btn bg-white text-black hover:bg-white/90" href={appUrl}>
            Try the demo
          </a>
          <a className="btn btn-ghost" href={repository}>
            Read the code
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page flex flex-wrap justify-between gap-4 py-9 text-sm">
        <span className="text-faint">
          Bankai by Team Vyse, for the Kaya AI Grand Challenge, Edition 2
        </span>
        <div className="flex gap-5">
          <a href={repository} className="text-muted-foreground hover:text-white">
            GitHub
          </a>
          <a href={appUrl} className="text-muted-foreground hover:text-white">
            App
          </a>
          <a href={videoUrl} className="text-muted-foreground hover:text-white">
            Video
          </a>
        </div>
      </div>
    </footer>
  );
}
