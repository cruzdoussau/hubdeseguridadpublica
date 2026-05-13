type SectionLabelProps = {
  children: React.ReactNode;
  light?: boolean;
};

export function SectionLabel({ children, light = false }: SectionLabelProps) {
  return (
    <p
      className={`text-sm font-bold uppercase tracking-[0.22em] ${
        light ? "text-cyan-200" : "text-[#1746ff]"
      }`}
    >
      {children}
    </p>
  );
}