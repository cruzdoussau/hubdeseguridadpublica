type FeatureCardProps = {
  eyebrow: string;
  logo: string;
  title: string;
  text: string;
  className?: string;
  dark?: boolean;
};

export function FeatureCard({
  eyebrow,
  logo,
  title,
  text,
  className = "",
  dark = false,
}: FeatureCardProps) {
  return (
    <div className={`rounded-[2rem] p-7 shadow-xl ${className}`}>
      <p
        className={`text-sm font-bold uppercase tracking-[0.2em] ${
          dark ? "text-white/75" : "text-slate-500"
        }`}
      >
        {eyebrow}
      </p>

      <div
        className={`my-5 inline-flex h-14 min-w-14 items-center justify-center rounded-2xl px-4 text-xl font-black ${
          dark ? "bg-white/15 text-white" : "bg-slate-950/10 text-slate-900"
        }`}
      >
        {logo}
      </div>

      <h3 className="text-3xl font-black leading-tight">{title}</h3>

      <p className={`mt-2 leading-7 ${dark ? "text-white/75" : "text-slate-600"}`}>
        {text}
      </p>
    </div>
  );
}