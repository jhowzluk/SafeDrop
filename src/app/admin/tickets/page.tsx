"use client";

import { useMemo } from "react";
import { Header } from "@/components/layout/Header";
import { MOCK_TICKETS } from "@/lib/mockData";
import { ListOrdered, TrendingUp } from "lucide-react";
import Link from "next/link";

export default function AdminTicketsRankingPage() {
  
  // Group tickets by gameName to create the ranking
  const ranking = useMemo(() => {
    const map = new Map<string, {
      gameName: string;
      platform: string;
      count: number;
      slug: string;
    }>();

    MOCK_TICKETS.forEach(ticket => {
      // Only count pending or active tickets if you want to exclude approved ones,
      // but to show total engagement, we can count all or only 'pendente'. Let's count all.
      if (!map.has(ticket.gameName)) {
        map.set(ticket.gameName, {
          gameName: ticket.gameName,
          platform: ticket.platform, // just take the first platform reported
          count: 0,
          slug: ticket.gameName.toLowerCase().replace(/[^a-z0-9]+/g, '-')
        });
      }
      map.get(ticket.gameName)!.count += 1;
    });

    return Array.from(map.values()).sort((a, b) => b.count - a.count);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <ListOrdered className="w-8 h-8 text-neon-green" />
              <h1 className="text-3xl font-bold text-white tracking-tight">Ranking de Pedidos</h1>
            </div>
            <p className="text-zinc-400">Jogos mais solicitados pela comunidade para inclusão no Vault.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {ranking.map((item, index) => (
            <Link 
              href={`/admin/tickets/${item.slug}?game=${encodeURIComponent(item.gameName)}`} 
              key={item.gameName}
              className="block group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 backdrop-blur-sm transition-all hover:border-neon-purple/50 hover:bg-zinc-800/80 shadow-sm"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-8xl font-black text-white italic">{index + 1}</span>
              </div>
              
              <div className="relative z-10">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-neon-purple/10 px-3 py-1 text-xs font-bold text-neon-purple border border-neon-purple/20 mb-4">
                  <TrendingUp className="w-3.5 h-3.5" /> +{item.count} Pedidos
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2 leading-tight pr-8">{item.gameName}</h3>
                
                <div className="flex items-center gap-3 text-sm text-zinc-500 mt-4">
                  <span className="font-mono bg-zinc-950 px-2 py-0.5 rounded border border-zinc-800">
                    {item.platform}
                  </span>
                  <span className="text-xs group-hover:text-zinc-300 transition-colors">
                    Ver detalhes →
                  </span>
                </div>
              </div>
            </Link>
          ))}

          {ranking.length === 0 && (
            <div className="col-span-full py-20 text-center border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/20">
              <p className="text-zinc-500">Nenhum ticket encontrado.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
