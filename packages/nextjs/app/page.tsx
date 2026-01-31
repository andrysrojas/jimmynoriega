"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function WelcomePostgrado() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-between bg-base-100 p-6">
      
      <div className="flex-grow flex flex-col items-center justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8 max-w-2xl"
        >
          {/* Logo UPTA */}
          <div className="flex justify-center">
            <motion.div whileHover={{ scale: 1.05 }} className="relative w-48 h-48 drop-shadow-2xl">
              <Image src="/logo-upta.png" alt="Logo UPT Aragua" fill className="object-contain" priority />
            </motion.div>
          </div>

          <div className="space-y-2">
            <h1 className="text-4xl font-black text-primary uppercase tracking-tight">
              Postgrado de Informática
            </h1>
            {/* CAMBIO: Texto ahora en color BLANCO con 'text-white' */}
            <p className="text-xl italic font-light text-white">
              Especializaciones en Tecnologías Emergentes
            </p>
          </div>

          <div className="flex flex-col gap-4 items-center pt-4">
            <Link href="/menus" className="btn btn-primary btn-lg px-12 rounded-full shadow-lg hover:shadow-primary/30 transition-all">
              Ver Maestrías Disponibles
            </Link>
            
            <button className="btn btn-outline btn-warning border-2 opacity-70 cursor-not-allowed rounded-full px-8 italic">
              🪙 Próximamente: Compra de $UPTA
            </button>
            
            <div className="badge badge-outline badge-info gap-2 py-3 px-4 mt-2 font-bold uppercase tracking-widest text-[10px]">
              <span className="w-2 h-2 rounded-full bg-info animate-pulse"></span>
              Admisiones Abiertas 2026
            </div>
          </div>
        </motion.div>
      </div>

      {/* FOOTER */}
      <footer className="w-full text-center py-6 mt-8 border-t border-base-300 space-y-1">
        <p className="text-base-content/50 text-xs font-medium tracking-widest uppercase">
          Realizado por: <span className="text-primary font-bold">Jimmy Noriega</span>
        </p>
        <p className="text-base-content/40 text-[10px] font-bold uppercase tracking-[0.2em]">
          UPT Aragua — <span className="italic">Sede La Victoria</span>
        </p>
      </footer>
      
    </div>
  );
}