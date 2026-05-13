import "./globals.css";

export const metadata = {
  title: "Hub Seguridad Provincial",
  description: "Hub de Innovación y Seguridad Provincial",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}