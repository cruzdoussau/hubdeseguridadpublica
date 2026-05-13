type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "white";
};

export function Button({
  children,
  href = "#contacto",
  variant = "primary",
}: ButtonProps) {
  const styles = {
    primary: "bg-[#1746ff] text-white hover:bg-[#071b5f]",
    secondary:
      "border border-slate-300 bg-white text-slate-950 hover:border-[#1746ff] hover:text-[#1746ff]",
    white: "bg-white text-[#1746ff] hover:bg-cyan-100",
  };

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-7 py-4 text-sm font-black transition ${styles[variant]}`}
    >
      {children}
    </a>
  );
}