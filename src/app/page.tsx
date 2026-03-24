import { Header } from "@/components/layout/Header";
import { GameCard } from "@/components/game/GameCard";
import { searchGames } from "@/lib/mockData";
import { Shield, Zap, Search } from "lucide-react";

export default function Home() {
  const featuredGames = searchGames("");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 sm:py-32 bg-zinc-950">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-[0.05]" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-zinc-950 to-transparent" />
          
          <div className="container relative mx-auto px-4 md:px-6 flex flex-col items-center text-center">
            <span className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold bg-neon-purple/10 text-neon-purple border border-neon-purple/20 mb-6">
              <Shield className="w-4 h-4" />
              Sua fonte segura para downloads
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white max-w-4xl mb-6">
              Encontre o <span className="text-neon-green">jogo perfeito</span>. <br className="hidden md:block"/>
              Baixe com <span className="text-neon-purple">segurança total</span>.
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mb-10">
              A comunidade gamer reunida para ranquear e validar as melhores fontes para você jogar no PC sem preocupações.
            </p>
            
            <div className="w-full max-w-2xl flex relative md:hidden mb-8">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-500" />
              <input
                type="search"
                placeholder="Qual jogo você quer baixar hoje?"
                className="flex h-14 w-full rounded-full border-2 border-zinc-800 bg-zinc-900/80 px-4 py-2 text-base shadow-xl transition-colors placeholder:text-zinc-500 focus:border-neon-green focus:outline-none pl-12"
              />
            </div>
          </div>
        </section>

        {/* Featured Content Area */}
        <section className="py-16 bg-zinc-950">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4">
              <div className="flex items-center gap-3">
                <Zap className="w-6 h-6 text-neon-green" />
                <h2 className="text-2xl font-bold text-white tracking-tight">Jogos em Destaque</h2>
              </div>
              
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
                <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-zinc-100 text-zinc-900 whitespace-nowrap">
                  Todos
                </button>
                <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors whitespace-nowrap">
                  PC Oficiais
                </button>
                <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors whitespace-nowrap">
                  PlayStation Ports
                </button>
                <button className="px-4 py-1.5 rounded-full text-sm font-medium bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white transition-colors whitespace-nowrap">
                  Emuladores
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {featuredGames.map(game => (
                <GameCard key={game.id} game={game} />
              ))}
            </div>
            
            {!featuredGames.length && (
              <div className="text-center py-20 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/20">
                <p className="text-zinc-500">Nenhum jogo encontrado.</p>
              </div>
            )}
          </div>
        </section>
      </main>
      
      <footer className="border-t border-zinc-800 bg-zinc-950 py-10 mt-auto">
        <div className="container mx-auto px-4 text-center text-zinc-500 text-sm flex flex-col items-center">
          <p className="mb-2">SafeDrop não hospeda nenhum arquivo, apenas indexamos links enviados por usuários.</p>
          <p>© 2026 SafeDrop. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
