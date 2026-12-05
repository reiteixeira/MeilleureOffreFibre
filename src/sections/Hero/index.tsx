import { HeroIntro } from "./components/HeroIntro";
import { BoxSelector } from "./components/BoxSelector";

export const Hero = () => {
  return (
    <main className="mx-auto w-full max-w-6xl px-3 pb-10 pt-4 sm:px-6 sm:pt-8 lg:pt-12">
      <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-2 lg:gap-8">
        <HeroIntro />
        <BoxSelector />
      </div>
    </main>
  );
};
