import { Ecosystem } from "@/sections/ecosystem";
import { Cta, Numbers } from "@/sections/end";
import { Hero } from "@/sections/hero";
import { Curtain, Intro, ProductFrame, Statement } from "@/sections/light";
import { Story } from "@/sections/story";
import { Surfaces } from "@/sections/surfaces";

export function LandingPage() {
  return (
    <main className="-mt-[68px]">
      <Hero />
      <Story />
      <Curtain>
        <Intro />
        <ProductFrame />
        <Statement />
      </Curtain>
      <Ecosystem />
      <Surfaces />
      <Numbers />
      <Cta />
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
