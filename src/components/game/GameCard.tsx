import Link from "next/link";
import { Game } from "@/lib/mockData";
import { ShieldCheck, Crosshair } from "lucide-react";

export function GameCard({ game }: { game: Game }) {
  // Sort sources by rating and take the top one to show as a quick badge
  const topSource = [...game.sources].sort((a, b) => b.rating - a.rating)[0];

  return (
    <Link href={`/game/${game.id}`} className="block group">
      <div className="relative overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900/50 transition-all hover:border-zinc-700 hover:bg-zinc-800/80 shadow-sm hover:shadow-neon-purple/10">
        <div className="aspect-[3/4] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={game.coverImage}
            alt={game.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-zinc-950 to-transparent" />
        </div>
        
        <div className="absolute bottom-0 left-0 w-full p-4">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center rounded-sm px-2 py-0.5 text-xs font-semibold font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
              {game.platform}
            </span>
            {topSource?.isAdminTrusted && (
              <span title="Possui fontes verificadas" className="inline-flex items-center rounded-full p-1 bg-neon-green/20 text-neon-green">
                <ShieldCheck className="w-3 h-3" />
              </span>
            )}
          </div>
          <h3 className="font-bold text-lg text-white line-clamp-1 group-hover:text-neon-purple transition-colors">
            {game.title}
          </h3>
          <p className="text-zinc-400 text-xs mt-1 flex items-center gap-1">
            <Crosshair className="w-3 h-3" />
            {game.sources.length} Fontes de Download
          </p>
        </div>
      </div>
    </Link>
  );
}
