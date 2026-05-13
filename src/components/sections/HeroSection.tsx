import { heroBackgrounds } from "../../data/hubData";
export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#071b5f] pt-24 text-white"
    >
      <div className="absolute inset-0">
        {heroBackgrounds.map((image) => (
          <div
            key={image}
            className="hero-bg-slide absolute inset-0 bg-cover bg-center opacity-0"
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(7,27,95,0.96)_0%,rgba(7,27,95,0.82)_45%,rgba(23,70,255,0.45)_100%)]" />

      <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:58px_58px]" />

      <div className="relative mx-auto grid min-h-[550px] max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div>
          <div className="mb-7 inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-bold uppercase tracking-[0.18em] text-white/85 backdrop-blur">
            Ingeniería Albamar · Hikvision
          </div>

          <h1 className="max-w-4xl text-4xl font-black leading-[0.95] tracking-tight md:text-6xl lg:text-7xl">
            Seguridad inteligente para comunidades conectadas
          </h1>

          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/82 md:text-xl">
            Somos un espacio de articulación territorial que conecta tecnología,
            ingeniería y colaboración comunitaria para potenciar barrios,
            condominios, instituciones y municipios más seguros.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href="#sumate"
              className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-sm font-black text-[#1746ff] transition hover:bg-cyan-100"
            >
              Súmate al Hub
            </a>

            <a
              href="#servicios"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-4 text-sm font-black text-white transition hover:bg-white hover:text-[#1746ff]"
            >
              Ver servicios
            </a>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="grid grid-cols-2 gap-5">
            <div className="space-y-5 pt-12">
              <div className="h-64 rounded-[2rem] border border-white/15 bg-white/10 p-6 backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
                  Monitoreo
                </p>
                <h3 className="mt-16 text-4xl font-black">24/7</h3>
                <p className="mt-2 text-white/70">
                  Visualización, control y respuesta coordinada.
                </p>
              </div>

              <div className="h-48 rounded-[2rem] border border-white/15 bg-white/10 p-6 backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
                  Territorio
                </p>
                <h3 className="mt-6 text-3xl font-black">
                  Provincia conectada
                </h3>
              </div>
            </div>

            <div className="space-y-5">
              <div className="h-44 rounded-[2rem] border border-white/15 bg-white/10 p-6 backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
                  IA aplicada
                </p>
                <h3 className="mt-6 text-3xl font-black">
                  Prevención inteligente
                </h3>
              </div>

              <div className="h-64 rounded-[2rem] border border-white/15 bg-white/10 p-6 backdrop-blur">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-cyan-100">
                  Comunidad
                </p>
                <h3 className="mt-16 text-4xl font-black">+ Red</h3>
                <p className="mt-2 text-white/70">
                  Actores públicos, privados y vecinos trabajando juntos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}