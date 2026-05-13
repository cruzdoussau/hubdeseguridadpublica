import { navItems } from "../../data/hubData";
import { Button } from "../../ui/Button";

export function Header() {
  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#inicio" className="flex items-center gap-3">
          <div className="grid h-12 w-12 place-items-center rounded-full bg-[#1746ff] text-lg font-black text-white">
            H
          </div>
          <div>
            <p className="text-sm font-black uppercase leading-none tracking-[0.18em]">
              Hub Seguridad
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Innovación provincial
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-bold text-slate-600 hover:text-[#1746ff]">
              {item.label}
            </a>
          ))}
        </nav>

        <Button href="#contacto">Agenda una reunión</Button>
      </div>
    </header>
  );
}