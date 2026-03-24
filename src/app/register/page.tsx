"use client";

import Link from "next/link";
import { User, Mail, Lock, ShieldCheck, UserPlus } from "lucide-react";

export default function RegisterPage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-neon-green/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -left-20 w-80 h-80 bg-neon-purple/10 rounded-full blur-[120px]" />

      <Link href="/" className="absolute top-8 left-8 flex items-center space-x-2">
        <span className="text-xl font-bold tracking-tight text-white">
          <span className="text-neon-green">Safe</span>
          <span className="text-neon-purple">Drop</span>
        </span>
      </Link>

      <div className="w-full max-w-md z-10">
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-3 rounded-xl bg-neon-green/10 border border-neon-green/20 mb-4">
              <UserPlus className="w-8 h-8 text-neon-green" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Crie sua conta</h1>
            <p className="text-zinc-400">Junte-se a maior comunidade de downloads seguros do país.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 ml-1">Seu Nome</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input 
                  type="text" 
                  placeholder="Seu Nome Completo"
                  className="w-full bg-zinc-950/50 border border-zinc-700 rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-green/50 focus:border-neon-green transition-all placeholder:text-zinc-600"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 ml-1">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input 
                  type="email" 
                  placeholder="seu@email.com"
                  className="w-full bg-zinc-950/50 border border-zinc-700 rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-green/50 focus:border-neon-green transition-all placeholder:text-zinc-600"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 ml-1">Senha</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input 
                  type="password" 
                  placeholder="Mínimo 8 caracteres"
                  className="w-full bg-zinc-950/50 border border-zinc-700 rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-green/50 focus:border-neon-green transition-all placeholder:text-zinc-600"
                />
              </div>
            </div>

            <button className="w-full bg-neon-green hover:bg-neon-green/90 text-zinc-950 font-bold py-3 rounded-xl shadow-lg shadow-neon-green/20 transition-all active:scale-[0.98]">
              Criar Conta
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-zinc-800 text-center">
            <p className="text-zinc-400 text-sm">
              Já possui uma conta?{" "}
              <Link href="/login" className="text-neon-purple font-semibold hover:underline">
                Acesse agora
              </Link>
            </p>
          </div>
        </div>
        
        <div className="mt-8 flex items-center justify-center gap-2 text-zinc-500 text-xs text-center container px-6">
          <span>Ao se cadastrar, você concorda com nossos Termos de Uso e Política de Privacidade do SafeDrop.</span>
        </div>
      </div>
    </div>
  );
}
