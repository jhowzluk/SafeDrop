"use client";

import { useState } from "react";
import { DownloadSource } from "@/lib/mockData";
import { ShieldCheck, Star, ChevronDown, ChevronUp, MessageSquare, ExternalLink } from "lucide-react";

type SourceCardProps = {
  source: DownloadSource;
  onRateClick: (sourceId: string) => void;
};

export function SourceCard({ source, onRateClick }: SourceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-colors">
      <div className="p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-bold text-white">{source.name}</h3>
            {source.isAdminTrusted && (
              <span 
                className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium bg-neon-green/10 text-neon-green border border-neon-green/20"
                title="Selo de Confiança Admin: Fonte verificada e segura"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                Seguro
              </span>
            )}
          </div>
          
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center text-yellow-500">
              <Star className="w-4 h-4 fill-yellow-500 mr-1" />
              <span className="font-bold">{source.rating.toFixed(1)}</span>
              <span className="text-zinc-500 ml-1">({source.reviewCount} avaliações)</span>
            </div>
            
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-1 text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>{source.reviews.length} Comentários</span>
              {isExpanded ? <ChevronUp className="w-4 h-4 ml-1" /> : <ChevronDown className="w-4 h-4 ml-1" />}
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 md:items-center">
          <button 
            onClick={() => onRateClick(source.id)}
            className="px-4 py-2 rounded-lg text-sm font-medium border border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors"
          >
            Avaliar esta Fonte
          </button>
          
          <a 
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 px-5 py-2 rounded-lg text-sm font-bold bg-neon-purple text-white hover:bg-neon-purple/90 transition-colors shadow-[0_0_15px_rgba(168,85,247,0.3)] hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]"
          >
            Acessar Site
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-zinc-800 bg-zinc-950/50 p-5">
          <h4 className="font-semibold text-zinc-200 mb-4 flex items-center gap-2">
            Comentários Recentes
          </h4>
          
          {source.reviews.length > 0 ? (
            <div className="space-y-4">
              {source.reviews.map(review => (
                <div key={review.id} className="bg-zinc-900 rounded-lg p-4 border border-zinc-800/50">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 font-bold text-sm">
                        {review.user.substring(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <span className="font-medium text-zinc-200 block text-sm">{review.user}</span>
                        <span className="text-xs text-zinc-500">{review.date}</span>
                      </div>
                    </div>
                    <div className="flex text-yellow-500">
                      {[1, 2, 3, 4, 5].map(star => (
                        <Star 
                          key={star} 
                          className={`w-3 h-3 ${star <= review.rating ? "fill-yellow-500" : "text-zinc-700"}`} 
                        />
                      ))}
                    </div>
                  </div>
                  {review.comment && (
                    <p className="text-zinc-400 text-sm mt-2 pl-10 border-l-2 border-zinc-800">
                      {review.comment}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-zinc-500 text-sm italic">Nenhum comentário ainda. Seja o primeiro a avaliar!</p>
          )}
        </div>
      )}
    </div>
  );
}
