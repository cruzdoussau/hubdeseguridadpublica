import { news } from "../../data/hubData";
import { Button } from "../../ui/Button";
import { SectionLabel } from "../../ui/SectionLabel";

export function NewsSection() {
  return (
    <section className="px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel>Noticias y novedades</SectionLabel>

            <h2 className="mt-4 text-4xl font-black md:text-6xl">
              Actualidad del Hub
            </h2>
          </div>

          <Button href="#contacto" variant="secondary">
            Conversemos
          </Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {news.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="h-56 bg-gradient-to-br from-[#1746ff] via-[#05c7f2] to-[#071b5f]" />

              <div className="p-7">
                <div className="flex gap-3 text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                  <span>{item.date}</span>
                  <span>·</span>
                  <span>{item.category}</span>
                </div>

                <h3 className="mt-5 text-2xl font-black leading-tight">
                  {item.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}