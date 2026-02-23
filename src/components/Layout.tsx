import { ReactNode } from "react";
import { Trophy } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-sports-navy p-4 md:p-8 overflow-x-hidden">
      <div className="max-w-6xl mx-auto w-full">
        <header className="mb-6 md:mb-10 text-center">
          <h1 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-white to-sports-muted bg-clip-text text-transparent flex flex-col md:flex-row items-center justify-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-sports-card rounded-2xl border border-white/10 shadow-lg shadow-sports-accent/20">
              <Trophy className="w-6 h-6 md:w-10 md:h-10 text-sports-accent" />
            </div>
            <span className="text-center">
              Gerenciador de{" "}
              <span className="text-sports-accent block md:inline">
                Campeonatos
              </span>
            </span>
          </h1>
          <p className="text-sports-muted mt-2 md:mt-3 font-medium tracking-wide text-xs md:text-sm uppercase">
            Dashboard Profissional de Torneios
          </p>
        </header>

        <main className="animate-fade-in-up w-full">{children}</main>
      </div>
    </div>
  );
}
