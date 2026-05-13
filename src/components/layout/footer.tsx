import { navItems } from "../../data/hubData";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#071b5f] px-5 py-14 text-white lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-white text-lg font-black text-[#1746ff]">
              H
            </div>

            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em]">
                Hub Seguridad
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/60">
                Innovación provincial
              </p>
            </div>
          </div>

          <p className="mt-6 max-w-md leading-8 text-white/70">
            Un espacio para conectar tecnología, ingeniería, comunidades y
            oportunidades para territorios más seguros.
          </p>
        </div>

        <div>
          <h4 className="font-black">Enlaces</h4>

          <div className="mt-4 grid gap-3 text-sm text-white/65">
            {navItems.slice(0, 5).map((item) => (
              <a key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-black">Contacto</h4>

          <div className="mt-4 grid gap-3 text-sm text-white/65">
            <p>contacto@ingenieriaalbamar.cl</p>
            <p>+56 9 0000 0000</p>
            <p>Lunes a viernes · 09:00 a 18:00 hrs</p>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 pt-6 text-sm text-white/50">
        © {currentYear} Hub de Innovación y Seguridad Provincial · Ingeniería
        Albamar · Hikvision
      </div>
    </footer>
  );
}