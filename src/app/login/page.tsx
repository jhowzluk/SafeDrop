"use client";

import Link from "next/link";
import { LogIn, Mail, Lock, ShieldCheck } from "lucide-react";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col justify-center items-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-neon-purple/20 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-20 w-80 h-80 bg-neon-green/10 rounded-full blur-[120px]" />

      <Link href="/" className="absolute top-8 left-8 flex items-center space-x-2">
        <span className="text-xl font-bold tracking-tight text-white">
          <span className="text-neon-green">Safe</span>
          <span className="text-neon-purple">Drop</span>
        </span>
      </Link>

      <div className="w-full max-w-md z-10">
        <div className="bg-zinc-900/50 backdrop-blur-xl border border-zinc-800 rounded-2xl p-8 shadow-2xl">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center p-3 rounded-xl bg-neon-purple/10 border border-neon-purple/20 mb-4">
              <LogIn className="w-8 h-8 text-neon-purple" />
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">Bem-vindo!</h1>
            <p className="text-zinc-400">Acesse sua conta para gerenciar seus tickets e reviews.</p>
          </div>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300 ml-1">E-mail</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input 
                  type="email" 
                  placeholder="seu@email.com"
                  className="w-full bg-zinc-950/50 border border-zinc-700 rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple transition-all placeholder:text-zinc-600"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center px-1">
                <label className="text-sm font-medium text-zinc-300">Senha</label>
                <button type="button" className="text-xs text-neon-purple hover:underline">Esqueceu a senha?</button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                <input 
                  type="password" 
                  placeholder="••••••••"
                  className="w-full bg-zinc-950/50 border border-zinc-700 rounded-xl py-3 pl-11 pr-4 text-white focus:outline-none focus:ring-2 focus:ring-neon-purple/50 focus:border-neon-purple transition-all placeholder:text-zinc-600"
                />
              </div>
            </div>

            <button className="w-full bg-neon-purple hover:bg-neon-purple/90 text-white font-bold py-3 rounded-xl shadow-lg shadow-neon-purple/20 transition-all active:scale-[0.98]">
              Entrar
            </button>
          </form>

          <div className="mt-8 pt-8 border-t border-zinc-800 text-center">
            <p className="text-zinc-400 text-sm">
              Não tem uma conta?{" "}
              <Link href="/register" className="text-neon-green font-semibold hover:underline">
                Cadastre-se agora
              </Link>
            </p>
          </div>
        </div>
        
        <div className="mt-8 flex items-center justify-center gap-2 text-zinc-500 text-xs">
          <ShieldCheck className="w-4 h-4 text-neon-green" />
          <span>Segurança garantida pelo SafeDrop Admin</span>
        </div>
      </div>
    </div>
  );
}
