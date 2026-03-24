"use client";

import { useMemo, useState } from "react";
import { Header } from "@/components/layout/Header";
import { MOCK_TICKETS } from "@/lib/mockData";
import { ArrowLeft, User, MessageSquare } from "lucide-react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

export default function AdminTicketDetailsPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const gameName = searchParams.get("game") || "Jogo Desconhecido";

  // Filter tickets for this specific game
  const gameTickets = useMemo(() => {
    return MOCK_TICKETS.filter(t => t.gameName === gameName);
  }, [gameName]);

  const handleApproveGame = () => {
    router.push(`/admin/games/new?name=${encodeURIComponent(gameName)}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        
        <Link href="/admin/tickets" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Voltar para o Ranking
        </Link>

        <>
          <div className="flex flex-col lg:flex-row items-start justify-between mb-10 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-zinc-900 border border-zinc-800 px-3 py-1 text-sm text-zinc-300 font-medium mb-4">
                <span className="w-2 h-2 rounded-full bg-neon-purple animate-pulse"></span>
                {gameTickets.length} tickets abertos
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight mb-2">
                {gameName}
              </h1>
              <p className="text-zinc-400 text-lg">
                Lendo os motivos da comunidade para aprovação deste jogo.
              </p>
            </div>

            <div className="w-full lg:w-auto">
              <button 
                onClick={handleApproveGame}
                className="w-full lg:w-auto bg-neon-green hover:bg-neon-green/90 text-zinc-950 font-bold py-3 px-8 rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.2)] transition-all active:scale-[0.98] flex items-center justify-center gap-2"
              >
                Cadastrar este Jogo →
              </button>
            </div>
          </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {gameTickets.map((ticket) => (
                <div key={ticket.id} className="bg-zinc-900/60 border border-zinc-800 rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                      <User className="w-5 h-5 text-zinc-400" />
                    </div>
                    <div>
                      <p className="text-white font-medium">{ticket.submittedBy}</p>
                      <p className="text-xs text-zinc-500">{ticket.date}</p>
                    </div>
                  </div>
                  
                  <div className="bg-zinc-950/50 rounded-xl p-4 border border-zinc-800/50 relative">
                    <MessageSquare className="w-4 h-4 text-zinc-600 absolute top-4 right-4" />
                    <p className="text-zinc-300 text-sm leading-relaxed pr-6 italic">
                      &quot;{ticket.description}&quot;
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        
      </main>
    </div>
  );
}
