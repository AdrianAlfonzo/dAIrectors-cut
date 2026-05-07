"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GoogleGenerativeAI } from "@google/generative-ai";

export default function Home() {
  const [isWarping, setIsWarping] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [script, setScript] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const startJourney = () => {
    setIsWarping(true);
    setTimeout(() => {
      setShowInput(true);
      setIsWarping(false);
    }, 1200);
  };

  const analyzeScript = async () => {
    if (!script) return alert("Escribe algo primero, director...");
    setIsAnalyzing(true);

    try {
      const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY!);
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

      // le damos "personalidad" y rol al agente (prompt engineering)
      const prompt = `Actúa como un Asistente de Dirección y Script Doctor experto en análisis de guiones cinematográficos.
      Analiza el siguiente fragmento de guión y proporciona:
      1. El género predominante.
      2. Tres sugerencias creativas para mejorar el tono cinematográfico y el impacto visual.
      3. Una evaluación del tono.
      
      Guión: ${script}`;

    } catch (error) {
      console.error("Error con Gemini:", error);
      alert("Hubo un error al conectar con el cerebro de la IA.");
    } finally {
      setIsAnalyzing(false);
    }

    
    // Simulacro de IA
    setTimeout(() => {
      setIsAnalyzing(false);
      alert("Análisis completo: Tu escena tiene un tono cinematográfico alto. ¡Buen trabajo, director!");
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-black flex flex-col items-center justify-center text-white p-4 overflow-hidden relative">
      <AnimatePresence>
        {!showInput && (
          <motion.div
            exit={{ scale: 2, opacity: 0, filter: "blur(10px)" }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center"
          >
            <div className="relative group mb-8">
              <div className="absolute -inset-1 bg-gradient-to-r from-gray-600 to-gray-900 rounded-lg blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
              <h1 className="relative text-7xl md:text-8xl font-black tracking-tighter bg-gradient-to-b from-white via-gray-200 to-gray-500 bg-clip-text text-transparent select-none">
                dAIrector's cut
              </h1>
            </div>

            <button
              onClick={startJourney}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full text-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition duration-300"
            >
              Empezar a crear
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* EFECTO HIPERVUELO */}
      {isWarping && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden bg-black z-40">
          {[...Array(70)].map((_, i) => {
            const angle = Math.random() * Math.PI * 2;
            const finalDist = 2000;
            return (
              <motion.div
                key={i}
                initial={{ x: 0, y: 0, width: "4px", height: "2px", opacity: 0, scale: 0.5 }}
                animate={{ 
                  x: Math.cos(angle) * finalDist, 
                  y: Math.sin(angle) * finalDist,
                  width: ["4px", "4px", "400px"],
                  opacity: [0, 1, 1, 0],
                  scale: [0.5, 1, 1] 
                }}
                className="absolute top-1/2 left-1/2 bg-white rounded-full origin-left z-50"
                style={{ rotate: `${angle * 180 / Math.PI}deg`, boxShadow: "0 0 20px 2px white, 0 0 10px blue" }}
                transition={{ duration: 0.9, ease: "easeIn", delay: Math.random() * 0.3 }}
              />
            );
          })}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0] }} transition={{ duration: 0.3, delay: 0.8 }} className="absolute inset-0 bg-white z-50" />
        </div>
      )}

      {/* SECCIÓN DEL INPUT */}
      {showInput && (
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-4xl p-1 bg-gradient-to-b from-gray-800 to-transparent rounded-2xl shadow-2xl"
        >
          <div className="bg-[#0a0a0a] rounded-xl p-8 shadow-inner relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
            
            <textarea 
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="ESCENA 1 - INTERIOR - NOCHE..."
              className="w-full h-80 bg-transparent text-gray-200 text-xl font-mono leading-relaxed placeholder-gray-700 outline-none resize-none relative z-10"
            />
            
            <div className="flex justify-between items-center mt-4 relative z-10">
              <button onClick={() => setShowInput(false)} className="text-gray-500 hover:text-white transition-colors text-sm font-mono uppercase tracking-widest">
                ← Volver
              </button>

              <button 
                onClick={analyzeScript}
                disabled={isAnalyzing}
                className={`px-8 py-3 rounded-lg font-bold transition-all duration-300 ${
                  isAnalyzing 
                    ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                    : 'bg-white text-black hover:bg-blue-600 hover:text-white'
                }`}
              >
                {isAnalyzing ? "Analizando..." : "Procesar con IA"}
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </main>
  );
}