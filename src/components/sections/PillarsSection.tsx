import { pillars } from "../../data/hubData";

export function PillarsSection() {
  return (
    <section className="px-5 pb-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-3">
        {pillars.map((pillar) => (
          <article
            key={pillar.title}
            className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
          >
            <span className="text-5xl font-black text-[#1746ff]/20">
              {pillar.number}
            </span>

            <h3 className="mt-8 text-2xl font-black">{pillar.title}</h3>

            <p className="mt-4 leading-7 text-slate-600">{pillar.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}