"use client";

import { useState } from "react";
import { Star, X } from "lucide-react";

type RatingModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (rating: number, comment: string) => void;
  sourceName: string;
};

export function RatingModal({ isOpen, onClose, onSubmit, sourceName }: RatingModalProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) return;
    
    onSubmit(rating, comment);
    // Reset state for next open
    setRating(0);
    setHoverRating(0);
    setComment("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-zinc-800">
          <h2 className="text-lg font-bold text-white">Avaliar Fonte</h2>
          <button 
            onClick={onClose}
            className="text-zinc-400 hover:text-zinc-100 transition-colors rounded-full hover:bg-zinc-800 p-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          <div className="mb-6 text-center">
            <p className="text-zinc-400 text-sm mb-2">Qual foi sua experiência baixando por:</p>
            <p className="text-neon-green font-semibold">{sourceName}</p>
          </div>

          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                onClick={() => setRating(star)}
                className="focus:outline-none transition-transform hover:scale-110"
              >
                <Star 
                  className={`w-8 h-8 ${
                    star <= (hoverRating || rating) 
                      ? "fill-yellow-500 text-yellow-500 shadow-yellow-500/50 drop-shadow-[0_0_8px_rgba(234,179,8,0.5)]" 
                      : "text-zinc-700"
                  }`} 
                />
              </button>
            ))}
          </div>

          <div className="mb-6">
            <label htmlFor="comment" className="block text-sm font-medium text-zinc-300 mb-2">
              Comentário (opcional)
            </label>
            <textarea
              id="comment"
              rows={4}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Descreva sua experiência. Tinha vírus? O download foi rápido? Deu certo?"
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-colors resize-none"
            />
          </div>

          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm font-medium text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={rating === 0}
              className="px-6 py-2 rounded-lg text-sm font-bold bg-neon-purple text-white hover:bg-neon-purple/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Enviar Avaliação
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
