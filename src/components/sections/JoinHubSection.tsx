import { Button } from "../../ui/Button";
import { SectionLabel } from "../../ui/SectionLabel";

export function JoinHubSection() {
  return (
    <section id="sumate" className="bg-[#f2f5ff] px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <SectionLabel>Súmate al Hub</SectionLabel>

          <h2 className="mt-4 text-4xl font-black md:text-6xl">
            Sé parte de una red para transformar la seguridad local
          </h2>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="rounded-[2rem] bg-white p-8 shadow-sm md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#1746ff]">
              Comunidad
            </p>

            <h3 className="mt-4 text-3xl font-black">
              Barrios, condominios e instituciones
            </h3>

            <p className="mt-5 leading-8 text-slate-600">
              Accede a soluciones de seguridad, diagnóstico territorial,
              propuestas de implementación y modelos de protección adaptados a
              tu realidad.
            </p>

            <div className="mt-8">
              <Button href="#contacto">Solicitar diagnóstico</Button>
            </div>
          </article>

          <article className="rounded-[2rem] bg-[#071b5f] p-8 text-white shadow-sm md:p-10">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-200">
              Red de alianzas
            </p>

            <h3 className="mt-4 text-3xl font-black">
              Municipios, empresas y actores estratégicos
            </h3>

            <p className="mt-5 leading-8 text-white/72">
              Colabora en proyectos de seguridad inteligente, pilotos
              territoriales, innovación aplicada y articulación público-privada.
            </p>

            <div className="mt-8">
              <Button href="#contacto" variant="white">
                Crear alianza
              </Button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}