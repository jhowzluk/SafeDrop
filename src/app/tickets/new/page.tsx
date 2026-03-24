"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { TicketPlus, Gamepad2, Globe, FileText, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function NewTicketPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    setTimeout(() => {
      setIsSubmitted(true);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-12 flex justify-center items-center">
        <div className="w-full max-w-2xl relative">
          
          {/* Background decoration */}
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-neon-purple/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-neon-green/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="bg-zinc-900/40 backdrop-blur-md border border-zinc-800 rounded-3xl p-8 md:p-10 shadow-2xl relative z-10 overflow-hidden">
            
            {!isSubmitted ? (
              <>
                <div className="mb-10 text-center">
                  <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-zinc-800/50 border border-zinc-700/50 mb-6 shadow-inner">
                    <TicketPlus className="w-10 h-10 text-neon-purple" />
                  </div>
                  <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-3 tracking-tight">
                    Sugerir um <span className="text-neon-purple">Jogo</span>
                  </h1>
                  <p className="text-zinc-400 text-lg max-w-md mx-auto">
                    Não encontrou o que procurava? Abra um ticket e nossa equipe analisará sua sugestão.
                  </p>
                </div>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-zinc-300 ml-1">Nome do Jogo *</label>
                      <div className="relative group">
                        <Gamepad2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-neon-purple transition-colors" />
                        <input 
                          type="text" 
                          required
                          placeholder="Ex: Cyberpunk 2077"
                          className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple transition-all placeholder:text-zinc-600 shadow-inner"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-zinc-300 ml-1">Plataforma *</label>
                      <select 
                        required
                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-3.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple transition-all appearance-none cursor-pointer shadow-inner"
                      >
                        <option value="" disabled selected>Selecione a plataforma</option>
                        <option value="PC">PC Windows</option>
                        <option value="Emulador">Emulador (Switch/PS/Xbox)</option>
                        <option value="Android">Android</option>
                        <option value="Outro">Outro</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-zinc-300 ml-1">Descrição / Justificativa *</label>
                    <div className="relative group">
                      <FileText className="absolute left-4 top-4 w-5 h-5 text-zinc-500 group-focus-within:text-neon-purple transition-colors" />
                      <textarea 
                        required
                        rows={4}
                        placeholder="Por que devemos adicionar este jogo? (ex: Última DLC lançada, versão dublada, etc)"
                        className="w-full bg-zinc-950/50 border border-zinc-800 rounded-2xl py-3.5 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple transition-all placeholder:text-zinc-600 resize-none shadow-inner"
                      />
                    </div>
                  </div>


                  <div className="pt-4">
                    <button type="submit" className="w-full bg-neon-purple hover:bg-neon-purple/90 text-white font-bold text-lg py-4 rounded-2xl shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)] transition-all active:scale-[0.98]">
                      Enviar Pedido
                    </button>
                  </div>
                </form>
              </>
            ) : (
              <div className="text-center py-10 animate-in fade-in zoom-in duration-500">
                <div className="inline-flex items-center justify-center p-5 rounded-full bg-neon-green/10 border border-neon-green/30 mb-6 shadow-[0_0_30px_rgba(34,197,94,0.2)]">
                  <CheckCircle2 className="w-16 h-16 text-neon-green" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">Ticket Enviado!</h2>
                <p className="text-zinc-400 text-lg mb-10 max-w-md mx-auto">
                  Os administradores já receberam sua solicitação. Fique de olho na plataforma para as novidades.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-3 rounded-xl border border-zinc-700 bg-zinc-800 text-white font-medium hover:bg-zinc-700 transition-colors"
                  >
                    Abrir novo ticket
                  </button>
                  <Link 
                    href="/"
                    className="px-6 py-3 rounded-xl border border-neon-purple/50 bg-neon-purple/10 text-neon-purple font-medium hover:bg-neon-purple/20 transition-colors"
                  >
                    Voltar ao início
                  </Link>
                </div>
              </div>
            )}
            
          </div>
        </div>
      </main>
    </div>
  );
}
