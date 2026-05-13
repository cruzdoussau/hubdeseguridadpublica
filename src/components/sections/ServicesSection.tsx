import { benefits, services } from "../../data/hubData";
export function ServicesSection() {
  return (
    <section
      id="servicios"
      className="bg-[#071b5f] px-5 py-24 text-white lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.22em] text-cyan-200">
              Servicios del Hub
            </p>

            <h2 className="mt-4 text-4xl font-black md:text-6xl">
              Beneficios y soluciones para territorios protegidos
            </h2>

            <p className="mt-6 text-lg leading-8 text-white/70">
              Un portafolio de soluciones diseñado para implementar seguridad
              inteligente de forma modular, escalable y adaptada a cada
              comunidad.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {services.map((service) => (
              <div
                key={service}
                className="rounded-2xl border border-white/10 bg-white/10 p-5 text-sm font-bold backdrop-blur transition hover:bg-white hover:text-[#071b5f]"
              >
                {service}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {benefits.map((item) => (
            <div
              key={item}
              className="rounded-[1.5rem] bg-white p-6 font-black text-[#071b5f]"
            >
              ✓ {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}