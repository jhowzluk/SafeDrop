import Link from "next/link";
import { Search, User, LogIn, TicketPlus, ShieldAlert } from "lucide-react";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center px-4 md:px-6">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="text-xl font-bold tracking-tight text-white">
              <span className="text-neon-green">Safe</span>
              <span className="text-neon-purple">Drop</span>
            </span>
          </Link>
        </div>
        
        <div className="flex flex-1 items-center justify-between space-x-2 md:justify-end">
          <div className="w-full max-w-lg lg:max-w-xs xl:max-w-md hidden md:flex items-center">
            <div className="relative w-full">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-zinc-500" />
              <input
                type="search"
                placeholder="Buscar jogos..."
                className="flex h-9 w-full rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1 text-sm shadow-sm transition-colors placeholder:text-zinc-500 focus:border-neon-purple focus:outline-none focus:ring-1 focus:ring-neon-purple pl-9"
              />
            </div>
          </div>
          
          <nav className="flex items-center gap-2">
            <Link href="/admin/tickets" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors text-zinc-400 hover:text-neon-green h-9 px-2" title="Admin">
              <ShieldAlert className="h-5 w-5" />
            </Link>
            <Link href="/tickets/new" className="hidden md:inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors text-neon-purple hover:text-neon-purple/80 hover:bg-neon-purple/10 h-9 px-4 py-2 border border-transparent hover:border-neon-purple/30">
              <TicketPlus className="mr-2 h-4 w-4" /> sugerir jogo
            </Link>
            <Link href="/register" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors hover:bg-zinc-800 hover:text-zinc-50 h-9 px-4 py-2 text-zinc-300">
              <span className="hidden sm:inline">Cadastro</span>
              <User className="sm:hidden h-4 w-4" />
            </Link>
            <Link href="/login" className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium transition-colors bg-neon-purple text-white hover:bg-neon-purple/90 h-9 px-4 py-2 shadow border border-purple-600/50">
              <span className="hidden sm:inline">Entrar</span>
              <LogIn className="sm:hidden h-4 w-4" />
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
