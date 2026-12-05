const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-teal-600">
    <path d="m5 12 4 4L19 6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-5 w-5">
    <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.24.2 2.45.56 3.57.11.36.03.76-.24 1.03l-2.2 2.19z" />
  </svg>
);

export const Advisor = () => {
  return (
    <section className="mx-auto w-full max-w-[1150px] px-5 py-8 md:px-6 md:py-10 xl:px-0">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-10">
        <div className="flex min-w-0 flex-col">
          <h2 className="text-[27px] font-bold leading-tight text-blue-950 md:text-[32px]">
            {"Un conseiller vous accompagne"}
          </h2>
          <p className="mt-4 text-base leading-6 text-blue-950/80">
            {"Nous vérifions la disponibilité des opérateurs à votre adresse et nous trouvons les forfaits correspondant à vos besoins. Une fois la bonne offre choisie, nous nous occupons des démarches d'abonnement et de changement d'opérateur."}
          </p>
          <ul className="mt-7 flex list-none flex-col gap-5 p-0 text-base leading-6 text-blue-950">
            <li className="flex items-start gap-3"><CheckIcon /><span>{"Comparez les "}<strong>meilleures offres</strong>{" avec un conseiller."}</span></li>
            <li className="flex items-start gap-3"><CheckIcon /><span><strong>Service gratuit</strong>{" du lundi au vendredi de 10h à 19h."}</span></li>
            <li className="flex items-start gap-3"><CheckIcon /><span>{"Jusqu'à "}<strong>456 €/an d'économies</strong>{" sur vos abonnements*"}</span></li>
          </ul>
          <div className="mt-7 flex min-h-[54px] items-center justify-center gap-2 rounded-lg bg-green-100 px-4 py-3 text-base font-medium text-green-800">
            <span className="h-3 w-3 animate-pulse rounded-full bg-green-500 ring-4 ring-green-500/20" />
            {"9 experts sont disponibles"}
          </div>
          <button type="button" className="mt-5 flex h-[50px] items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 text-base font-bold text-white shadow-md hover:bg-orange-600">
            <PhoneIcon />
            {"Rappel gratuit"}
          </button>
        </div>
        <div className="w-full">
          <img
            src="images/advisor.jpeg"
            alt="Conseiller au téléphone avec un casque"
            className="h-[320px] w-full rounded-xl object-cover object-center sm:h-[400px] md:h-[468px]"
          />
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-[900px] text-center text-[9px] leading-[15px] text-blue-950">
        {"* Économie maximale de 455,88 € la première année. Montant basé sur la différence de coût annuel entre le pack Freebox Pop + Forfait Free 5G (479,88 €/an) et le pack Orange Livebox Up Fibre + Forfait 100Go 5G (935,76 €/an) le 14/11/2025. Offres soumises à conditions."}
      </p>
    </section>
  );
};

