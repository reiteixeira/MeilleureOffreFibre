import { BoxOption } from "./BoxOption";

export const BoxSelector = () => {
  return (
    <div className="flex min-w-0 flex-col justify-center rounded-2xl bg-white p-4 shadow-lg sm:p-6 lg:p-8">
      <div className="box-border caret-transparent min-h-0 min-w-0 outline-[3px] text-center no-underline md:min-h-[auto] md:min-w-[auto]">
        <h2 className="mb-5 text-left text-2xl font-medium leading-tight text-blue-950 sm:text-[28px]">
          {"Quelle box cherchez-vous ?"}
        </h2>
        <div className="box-border caret-transparent max-w-none outline-[3px] no-underline mx-auto md:max-w-[660px] lg:max-w-[600px]">
          <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3 lg:grid-cols-2">
            <BoxOption icon="fibre" label="Une offre fibre" />
            <BoxOption icon="tv" label="Une box avec TV" />
            <BoxOption icon="mobile" label="Une box + forfait mobile" />
            <BoxOption icon="tv-plus" label="Box + TV + Canal+" />
            <BoxOption icon="budget" label="Une box pas chère" />
            <BoxOption icon="wifi" label="Une box 5G" />
          </div>
        </div>
        <div className="mt-4">
          <button type="button" className="w-full rounded-lg bg-orange-500 px-4 py-4 text-base font-bold text-white hover:bg-orange-600 sm:text-lg lg:text-base">
            {"Calculer mes économies"}
          </button>
        </div>
      </div>
    </div>
  );
};
