import { DesktopOffers } from "./DesktopOffers";

export const HeroIntro = () => {
  return (
    <section className="relative flex min-h-[500px] min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-4 sm:min-h-[530px] sm:p-6 lg:min-h-[560px] lg:p-8">
      <img
        src="images/family-fibre.jpeg"
        alt="Famille profitant de sa box internet"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-black/75" aria-hidden="true" />
      <div className="relative z-10 pt-3 sm:pt-4">
        <h1 className="max-w-xl text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-[40px]">
          Économisez <span className="text-orange-500">jusqu'à 370€</span> sur vos abonnements
        </h1>
        <p className="mt-4 text-base text-white sm:text-lg">Demande rapide et sans engagement</p>
      </div>
      <DesktopOffers />
    </section>
  );
};
