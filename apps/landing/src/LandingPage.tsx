import { Closing } from "@/components/site";
import { Bento } from "@/sections/bento";
import { Hero } from "@/sections/hero";
import { Story } from "@/sections/story";
import { AmberThread, Results, Walkthrough } from "@/sections/stories";

export function LandingPage() {
  return (
    <main className="-mt-[68px]">
      <Hero />
      <Story />
      <Bento />
      <Walkthrough />
      <AmberThread />
      <Results />
      <Closing />
    </main>
  );
}

export function NotFoundPage() {
  return (
    <main className="page grid min-h-[70svh] place-content-center text-center">
      <h1 className="text-4xl font-semibold tracking-[-0.03em]">This page doesn't exist.</h1>
      <a href="/" className="btn btn-primary mx-auto mt-8">
        Back to Bankai
      </a>
    </main>
  );
}
