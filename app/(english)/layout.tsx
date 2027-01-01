import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  title: "Maurício Soares | C# and Blazor Developer",
  description: "Maurício dos Santos Soares: professional experience and projects with C#, .NET, Blazor, Entity Framework Core and SQL Server. Available for international work.",
  robots: { index: false, follow: false },
  icons: { icon: "/favicon.svg" },
};

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className="antialiased">{children}</body></html>;
}
