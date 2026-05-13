import { SectionLabel } from "../../ui/SectionLabel";
export function ContactSection() {
  return (
    <section id="contacto" className="bg-[#f2f5ff] px-5 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <SectionLabel>Contacto</SectionLabel>

          <h2 className="mt-4 text-4xl font-black md:text-6xl">
            Agenda una presentación del Hub
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Conversemos sobre cómo implementar soluciones de seguridad
            inteligente en tu comuna, barrio, condominio o institución.
          </p>

          <div className="mt-8 space-y-3 text-slate-700">
            <p>✉ contacto@ingenieriaalbamar.cl</p>
            <p>☎ +56 9 0000 0000</p>
            <p>⌖ Provincia de San Antonio · Litoral Central</p>
          </div>
        </div>

        <form className="rounded-[2rem] bg-white p-6 shadow-xl md:p-8">
          <div className="grid gap-5 md:grid-cols-2">
            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-[#1746ff]"
              placeholder="Nombre"
            />

            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-[#1746ff]"
              placeholder="Institución / Empresa"
            />

            <input
              type="email"
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-[#1746ff]"
              placeholder="Correo"
            />

            <input
              className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-[#1746ff]"
              placeholder="Teléfono"
            />
          </div>

          <textarea
            rows={5}
            className="mt-5 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4 text-slate-950 outline-none focus:border-[#1746ff]"
            placeholder="Cuéntanos qué necesitas implementar"
          />

          <button
            type="button"
            className="mt-6 rounded-full bg-[#1746ff] px-8 py-4 font-black text-white transition hover:bg-[#071b5f]"
          >
            Enviar solicitud
          </button>
        </form>
      </div>
    </section>
  );
}