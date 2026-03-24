"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getGameById, MOCK_GAMES } from "@/lib/mockData";
import { Header } from "@/components/layout/Header";
import { SourceCard } from "@/components/source/SourceCard";
import { RatingModal } from "@/components/modals/RatingModal";
import { ArrowLeft, Monitor } from "lucide-react";
import Link from "next/link";

export default function GamePage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  
  // In a real app we'd fetch this. We use MOCK_GAMES directly or via function but since we want to modify state to Fake submission, we will manage state locally.
  const [games, setGames] = useState(MOCK_GAMES);
  const game = games.find(g => g.id === id);

  const [isRatingModalOpen, setIsRatingModalOpen] = useState(false);
  const [selectedSourceId, setSelectedSourceId] = useState<string | null>(null);

  if (!game) {
    return (
      <div className="min-h-screen flex flex-col bg-zinc-950">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center text-white">
          <h1 className="text-2xl font-bold mb-4">Jogo não encontrado.</h1>
          <button onClick={() => router.back()} className="text-neon-purple hover:underline">
            Voltar
          </button>
        </div>
      </div>
    );
  }

  // Sort sources by rating (descending)
  const sortedSources = [...game.sources].sort((a, b) => b.rating - a.rating);

  const handleRateClick = (sourceId: string) => {
    setSelectedSourceId(sourceId);
    setIsRatingModalOpen(true);
  };

  const handleRatingSubmit = (rating: number, comment: string) => {
    if (!selectedSourceId) return;

    setGames(prevGames => {
      const updatedGames = [...prevGames];
      const gameIndex = updatedGames.findIndex(g => g.id === game.id);
      if (gameIndex === -1) return prevGames;

      const updatedGame = { ...updatedGames[gameIndex] };
      const sourceIndex = updatedGame.sources.findIndex(s => s.id === selectedSourceId);
      if (sourceIndex === -1) return prevGames;

      const updatedSource = { ...updatedGame.sources[sourceIndex] };
      
      const newReview = {
        id: `r-new-${Date.now()}`,
        user: "Você (Logado)", // Fake logged-in user
        rating,
        comment,
        date: new Date().toISOString().split("T")[0] // YYYY-MM-DD
      };

      updatedSource.reviews = [newReview, ...updatedSource.reviews];
      // Recalculate average rating
      const totalRating = updatedSource.reviews.reduce((acc, curr) => acc + curr.rating, 0);
      updatedSource.rating = totalRating / updatedSource.reviews.length;
      updatedSource.reviewCount = updatedSource.reviews.length;

      updatedGame.sources[sourceIndex] = updatedSource;
      updatedGames[gameIndex] = updatedGame;
      
      return updatedGames;
    });
  };

  const selectedSource = game.sources.find(s => s.id === selectedSourceId);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950">
      <Header />
      
      <main className="flex-1 pb-20">
        {/* Game Hero */}
        <div className="relative h-[40vh] min-h-[300px] w-full bg-zinc-900 border-b border-zinc-800">
          <div className="absolute inset-0 overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img 
              src={game.coverImage} 
              alt={game.title} 
              className="w-full h-full object-cover opacity-20 blur-sm scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-zinc-950 to-transparent" />
          </div>
          
          <div className="absolute inset-0 flex items-end">
            <div className="container mx-auto px-4 md:px-6 pb-8 flex flex-col md:flex-row gap-6 md:items-end">
              <Link 
                href="/" 
                className="absolute top-6 left-4 md:left-6 inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors bg-zinc-950/50 px-3 py-1.5 rounded-full backdrop-blur-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Voltar</span>
              </Link>
              
              <div className="w-32 h-44 shrink-0 rounded-xl overflow-hidden shadow-2xl border-2 border-zinc-800 hidden md:block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={game.coverImage} alt={game.title} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex-1 mt-10 md:mt-0">
                <div className="flex items-center gap-2 mb-2">
                  <span className="inline-flex items-center gap-1.5 rounded-sm px-2.5 py-1 text-xs font-semibold font-mono bg-zinc-800 text-zinc-300 border border-zinc-700">
                    <Monitor className="w-3.5 h-3.5" />
                    {game.platform}
                  </span>
                </div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-2">
                  {game.title}
                </h1>
                <p className="text-zinc-400 text-sm md:text-base max-w-2xl">
                  {game.description}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">Fontes de Download</h2>
            <p className="text-zinc-400">Links para baixar o jogo ranqueados pela comunidade.</p>
          </div>
          
          <div className="flex flex-col gap-4 max-w-4xl">
            {sortedSources.length > 0 ? (
              sortedSources.map((source, index) => (
                <div key={source.id} className="relative">
                  {/* Rank Badge for Top 3 */}
                  {index < 3 && (
                    <div className={`absolute -left-3 -top-3 z-10 w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shadow-lg
                      ${index === 0 ? "bg-yellow-500 text-zinc-950" : 
                        index === 1 ? "bg-zinc-300 text-zinc-900" : 
                        "bg-orange-400 text-zinc-950"}`}
                    >
                      #{index + 1}
                    </div>
                  )}
                  <div className={index === 0 ? "ring-2 ring-neon-purple/50 rounded-xl" : ""}>
                    <SourceCard 
                      source={source} 
                      onRateClick={handleRateClick} 
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-20 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/20">
                <p className="text-zinc-500">Nenhuma fonte cadastrada para este jogo no momento.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <RatingModal 
        isOpen={isRatingModalOpen}
        onClose={() => setIsRatingModalOpen(false)}
        onSubmit={handleRatingSubmit}
        sourceName={selectedSource?.name || ""}
      />
    </div>
  );
}
