import { SectionLabel } from "../../ui/SectionLabel";
const allies = [
  "Ingeniería Albamar",
  "Hikvision",
  "Municipios",
  "Comunidades",
  "Empresas",
  "Dirigentes",
];

export function AlliesSection() {
  return (
    <section id="aliados" className="px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <SectionLabel>Nuestras alianzas</SectionLabel>

            <h2 className="mt-4 text-4xl font-black md:text-6xl">
              Instituciones y marcas que impulsan el ecosistema
            </h2>
          </div>

          <p className="text-lg leading-8 text-slate-600">
            El Hub se construye desde la colaboración entre ingeniería,
            tecnología, actores públicos, privados y comunitarios.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {allies.map((ally) => (
            <div
              key={ally}
              className="grid h-32 place-items-center rounded-[2rem] border border-slate-200 bg-white p-6 text-center text-xl font-black text-slate-700 shadow-sm"
            >
              {ally}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}