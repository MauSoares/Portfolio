import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Maurício Soares | Desenvolvedor C# e Blazor",
  description: "Portfólio de Maurício dos Santos Soares: experiência profissional e projetos com C#, .NET, Blazor, Entity Framework Core e SQL Server.",
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" },
};

export default function PortugueseLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body className="antialiased">{children}</body></html>;
}
