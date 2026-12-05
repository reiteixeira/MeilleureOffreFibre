import { BenefitCard } from "./components/BenefitCard";

export const Benefits = () => {
  return (
    <section className="box-border caret-transparent max-w-[1200px] min-h-[auto] min-w-[auto] outline-[3px] no-underline w-full mx-auto px-4 py-14 md:px-6">
      <p className="box-border caret-transparent text-orange-500 text-sm font-bold tracking-[1.4px] leading-5 outline-[3px] text-center no-underline uppercase">
        {"Pourquoi nous choisir"}
      </p>
      <h2 className="box-border caret-transparent text-blue-950 text-[26px] font-bold leading-[39px] outline-[3px] text-center no-underline mt-2 md:text-[34px] md:leading-[51px]">
        {"Des offres adaptées à vos besoins réels"}
      </h2>
      <p className="box-border caret-transparent text-gray-600 text-lg leading-7 max-w-2xl outline-[3px] text-center no-underline mt-3 mx-auto md:text-base md:leading-6">
        {"Nous analysons votre situation pour vous proposer uniquement les offres qui vous correspondent vraiment."}
      </p>
      <div className="box-border caret-transparent gap-x-6 grid grid-cols-[repeat(1,minmax(0,1fr))] outline-[3px] gap-y-6 no-underline mt-10 lg:grid-cols-[repeat(3,minmax(0,1fr))]">
        <BenefitCard
          icon="speed"
          title="Internet ultra-rapide"
          description="Profitez d'une connexion fibre performante sans coupure pour toute la famille."
          firstBenefit="Débit jusqu'à 1 Gb/s"
          secondBenefit="Wi-Fi 6 dernière génération"
          thirdBenefit="Installation incluse"
        />
        <BenefitCard
          icon="mobile"
          title="Forfait mobile généreux"
          description="Des forfaits avec data illimitée ou jusqu'à 200 Go selon vos besoins."
          firstBenefit="Appels & SMS illimités"
          secondBenefit="5G incluse"
          thirdBenefit="Roaming Europe & DOM"
        />
        <BenefitCard
          icon="tv"
          title="TV & streaming"
          description="TV et streaming réunis dans une seule offre pensée pour vous !"
          firstBenefit="180+ chaînes TV incluses"
          secondBenefit="Replay & enregistrement"
          thirdBenefit="Apps Netflix, Prime, Disney+"
        />
      </div>
    </section>
  );
};


