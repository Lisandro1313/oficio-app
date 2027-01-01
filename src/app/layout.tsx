import type { Metadata, Viewport } from "next";
import { Barlow, Barlow_Condensed } from "next/font/google";
import Link from "next/link";
import Logo from "@/components/Logo";
import "./globals.css";

const barlow = Barlow({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-barlow" });
const condensed = Barlow_Condensed({ subsets: ["latin"], weight: ["700"], variable: "--font-condensed" });

export const metadata: Metadata = {
  title: { default: "Oficio: gente de oficio en La Plata", template: "%s | Oficio" },
  description: "Demo de un buscador de oficios por zona, con datos de ejemplo.",
};

export const viewport: Viewport = { themeColor: "#0f2238" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${barlow.variable} ${condensed.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:bg-senal focus:p-3">
          Ir al contenido
        </a>

        <p className="bg-senal px-4 py-1.5 text-center text-sm font-medium">
          Demo con personas, precios y reseñas inventados.
        </p>

        <header className="sobre-azul bg-tinta text-white">
          <div className="ancho flex items-center justify-between py-3">
            <Link href="/" aria-label="Oficio, inicio">
              <Logo />
            </Link>
            <nav aria-label="Principal" className="flex gap-1 font-medium">
              <Link href="/buscar" className="p-3 hover:underline">
                Buscar
              </Link>
              <Link href="/guardados" className="p-3 hover:underline">
                Guardados
              </Link>
            </nav>
          </div>
        </header>

        <main id="contenido" className="flex-1">
          {children}
        </main>

        <footer className="mt-16 border-t border-linea py-8 text-sm text-gris">
          <div className="ancho">
            Proyecto de demostración. No hay cuentas ni pagos, y los pedidos no se envían ni se guardan.
          </div>
        </footer>
      </body>
    </html>
  );
}
