import { StepCard } from "./components/StepCard";

export const HowItWorks = () => {
  return (
    <section className="bg-blue-950 box-border caret-transparent outline-[3px] no-underline mx-4 px-4 py-14 md:mx-6 md:px-6">
      <h2 className="box-border caret-transparent text-white text-2xl font-extrabold tracking-[0.6px] leading-8 outline-[3px] text-center no-underline uppercase md:text-3xl md:tracking-[0.75px] md:leading-9">
        {"Comment ça marche ?"}
      </h2>
      <div className="box-border caret-transparent gap-x-6 grid grid-cols-none max-w-screen-lg outline-[3px] gap-y-6 no-underline mt-10 mx-auto px-4 lg:grid-cols-[repeat(3,minmax(0px,1fr))] lg:px-0">
        <StepCard
          stepNumber="01"
          icon="form"
          title="Remplissez le formulaire"
          description="Indiquez ce qui compte vraiment entre le prix, le débit, le Wi-Fi, la télévision, le streaming."
        />
        <StepCard
          stepNumber="02"
          icon="advisor"
          title="Échangez avec un conseiller"
          description="Pour maximiser les réductions, et vous aider à regrouper vos abonnements Fibre et mobile."
        />
        <StepCard
          stepNumber="03"
          icon="offer"
          title="Recevez votre offre"
          description="Retrouvez toutes les remises, les réductions et les offres de remboursement sur les offres internet."
        />
      </div>
    </section>
  );
};


