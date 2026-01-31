"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function PostgradoOferta() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  // Las 5 especialidades solicitadas
  const especialidades = [
    { nombre: "Maestría en Blockchain", area: "Web3 & Smart Contracts" },
    { nombre: "Maestría en Automatización Industrial Basada en Smart Grid", area: "Sistemas Potencia" },
    { nombre: "Maestría en Automatización basada en Agentes LLM", area: "IA Generativa" },
    { nombre: "Maestría en IA", area: "Machine Learning" },
    { nombre: "Maestría en Virtualización", area: "Cloud Infrastructure" }
  ];

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-slate-900 text-white p-8 font-sans">
      <div className="max-w-2xl mx-auto">
        <header className="mb-12 text-center">
          <h1 className="text-3xl font-black text-blue-400 uppercase tracking-tighter">
            Oferta Académica Postgrado
          </h1>
          <p className="text-white opacity-80 mt-2 italic">Seleccione su especialidad para la inscripción</p>
        </header>
        
        <div className="space-y-4">
          {especialidades.map((esp, i) => (
            <div key={i} className="flex justify-between items-center bg-slate-800 p-6 rounded-2xl border border-slate-700 hover:border-blue-500 transition-all shadow-xl group">
              <div>
                <h2 className="text-lg font-bold text-white group-hover:text-blue-300 transition-colors">{esp.nombre}</h2>
                <p className="text-blue-400 text-[10px] uppercase tracking-widest font-bold">{esp.area}</p>
              </div>
              <button 
                onClick={() => {
                  navigator.clipboard.writeText(esp.nombre);
                  alert(`✅ Copiado: ${esp.nombre}`);
                }}
                className="btn btn-primary btn-sm rounded-lg shadow-lg hover:scale-105"
              >
                COPIAR
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/registro" className="btn btn-outline btn-info btn-wide rounded-full">
            Ir a la Planilla de Registro →
          </Link>
        </div>

        {/* FOOTER CON CRÉDITOS */}
        <footer className="mt-20 pt-6 border-t border-slate-800 text-center">
          <p className="text-slate-500 text-xs uppercase tracking-[0.3em]">
            Realizado por: <span className="text-blue-400 font-bold">Jimmy Noriega</span>
          </p>
          <p className="text-slate-600 text-[10px] mt-1 font-bold">UPT ARAGUA - SEDE LA VICTORIA</p>
        </footer>
      </div>
    </div>
  );
}