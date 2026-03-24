"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { ArrowLeft, Save, Gamepad2, Link as LinkIcon, ImageIcon, FileText, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function AdminNewGamePage() {
  const searchParams = useSearchParams();
  const initialName = searchParams.get("name") || "";
  
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulando o salvamento e posterior carregamento do estado visual
    setTimeout(() => {
      setIsSaved(true);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-950">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8 max-w-4xl">
        <Link href="/admin/tickets" className="inline-flex items-center gap-2 text-zinc-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4" /> Cancelar Criação
        </Link>

        {isSaved ? (
          <div className="text-center py-20 animate-in fade-in zoom-in duration-500 border border-neon-green/30 bg-neon-green/5 rounded-3xl">
            <div className="inline-flex items-center justify-center p-5 rounded-full bg-neon-green/20 mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)]">
              <CheckCircle2 className="w-16 h-16 text-neon-green" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">Cadastro Concluído!</h2>
            <p className="text-zinc-400 max-w-lg mx-auto mb-8">
              O jogo foi adicionado ao catálogo oficial e todos os tickets pendentes foram migrados para o status de 'Aprovado'.
            </p>
            <Link 
              href="/admin/tickets"
              className="px-6 py-3 rounded-xl border border-neon-purple/50 bg-neon-purple/10 text-neon-purple font-medium hover:bg-neon-purple/20 transition-colors"
            >
              Voltar ao Início (Painel Admin)
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Adicionar Novo Jogo</h1>
              <p className="text-zinc-400">Preencha os dados do jogo que será listado no catálogo oficial do site.</p>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
              <h2 className="text-xl font-semibold text-white mb-4 pb-2 border-b border-zinc-800">
                Informações Principais
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-300 ml-1">Título do Jogo *</label>
                  <div className="relative group">
                    <Gamepad2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-neon-purple transition-colors" />
                    <input 
                      type="text" 
                      required
                      defaultValue={initialName}
                      placeholder="Ex: Cyberpunk 2077"
                      className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple transition-all placeholder:text-zinc-600"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-300 ml-1">Plataforma Exibida *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: PC Windows / Emulador"
                    className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple transition-all placeholder:text-zinc-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-300 ml-1 flex items-center gap-2">
                  Link da Capa do Jogo *
                </label>
                <div className="relative group">
                  <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-neon-purple transition-colors" />
                  <input 
                    type="url"
                    required 
                    placeholder="https://..."
                    className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple transition-all placeholder:text-zinc-600 font-mono text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-zinc-300 ml-1">Descrição Curta *</label>
                <div className="relative group">
                  <FileText className="absolute left-4 top-4 w-5 h-5 text-zinc-500 group-focus-within:text-neon-purple transition-colors" />
                  <textarea 
                    required
                    rows={4}
                    placeholder="Sinopse ou descritivo do que os usuários vão baixar."
                    className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple transition-all placeholder:text-zinc-600 resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
              <h2 className="text-xl font-semibold text-white mb-4 pb-2 border-b border-zinc-800">
                Fonte de Download (Primeiro Link)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-300 ml-1">Nome da Fonte *</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: DODI Repack"
                    className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl py-3 px-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-green/50 focus:border-neon-green transition-all placeholder:text-zinc-600"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold text-zinc-300 ml-1 flex items-center gap-2">
                    URL de Destino *
                  </label>
                  <div className="relative group">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500 group-focus-within:text-neon-green transition-colors" />
                    <input 
                      type="url"
                      required 
                      placeholder="https://..."
                      className="w-full bg-zinc-950/80 border border-zinc-800 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-green/50 focus:border-neon-green transition-all placeholder:text-zinc-600 font-mono text-sm"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button 
                type="submit" 
                className="bg-neon-green hover:bg-neon-green/90 text-zinc-950 font-bold text-lg py-4 px-10 rounded-2xl shadow-[0_0_20px_rgba(34,197,94,0.3)] transition-all active:scale-[0.98] flex items-center gap-2"
              >
                <Save className="w-5 h-5" /> Salvar Jogo no Banco
              </button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
