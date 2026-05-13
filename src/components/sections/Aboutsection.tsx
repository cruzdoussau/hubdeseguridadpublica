import { FeatureCard } from "../../ui/FeatureCard";
import { SectionLabel } from "../../ui/SectionLabel";

export function AboutSection() {
  return (
    <section id="quienes-somos" className="px-5 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <SectionLabel>Quiénes somos</SectionLabel>

          <h2 className="mt-4 text-4xl font-black leading-tight md:text-6xl">
            Impulsando la seguridad inteligente en el territorio
          </h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            El Hub de Innovación y Seguridad Provincial nace para articular
            soluciones concretas entre ingeniería local, tecnología global y
            comunidades que necesitan proteger sus espacios con herramientas
            modernas, escalables y sostenibles.
          </p>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            En nuestro Hub avanzamos en materias de seguridad comunal, generando
            encuentros comunales de seguridad para proyectar el futuro de la
            seguridad en la provincia.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <FeatureCard
            eyebrow="Ingeniería"
            logo="Albamar"
            title="Albamar"
            text="Implementación técnica y soluciones territoriales."
            className="min-h-72 bg-[#1746ff] text-white"
            dark
          />

          <FeatureCard
            eyebrow="Tecnología"
            logo="Hikvision"
            title="Hikvision"
            text="Videovigilancia, analítica y plataformas escalables."
            className="min-h-72 bg-slate-100 sm:mt-12"
          />

          <FeatureCard
            eyebrow="Comunidad"
            logo="Territorio"
            title="Barrios seguros"
            text="Trabajo comunitario en terreno, levantamiento de iniciativas y postulaciones a fondos."
            className="min-h-64 bg-slate-100"
          />

          <FeatureCard
            eyebrow="Gestión estratégica"
            logo="Hub"
            title="Trabajo colaborativo"
            text="Encuentros comunales junto a municipios para construir colaborativamente el futuro de la seguridad en la provincia."
            className="min-h-64 bg-[#05c7f2] text-[#071b5f] sm:mt-12"
          />
        </div>
      </div>
    </section>
  );
}