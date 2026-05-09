"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isWarping, setIsWarping] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [script, setScript] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState("");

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
    setAnalysis(""); // Limpiamos análisis previo

    try {
      // Intentamos con la versión v1beta y el modelo flash-lite que es el más flexible
      const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
      const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-lite:generateContent?key=${API_KEY}`;

      const response = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ 
            parts: [{ 
              text: `Actúa como un Asistente de Dirección y Script Doctor experto. 
              Analiza el siguiente fragmento de guion y proporciona:
              1. El género predominante.
              2. Tres sugerencias creativas para aumentar el impacto visual.
              3. Una evaluación del tono.
              
              Guion: ${script}` 
            }] 
          }],
        }),
      });

      const data = await response.json();

      if (data.error) {
        console.error("Error de la API:", data.error);
        
        // --- DIAGNÓSTICO AUTOMÁTICO ---
        // Si falla, consultamos qué modelos hay disponibles para la llave
        const diagRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`);
        const diagData = await diagRes.json();
        console.log("MODELOS DISPONIBLES EN TU CUENTA:", diagData);
        
        throw new Error(`${data.error.message}. Revisa la consola para ver modelos disponibles.`);
      }

      const aiText = data.candidates[0].content.parts[0].text;
      setAnalysis(aiText);

    } catch (error: any) {
      console.error("Detalle del error:", error);
      alert(`Error: ${error.message}`);
    } finally {
      setIsAnalyzing(false);
    }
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

      {/* SECCIÓN DEL INPUT Y RESULTADOS */}
      {showInput && (
        <div className="w-full max-w-4xl flex flex-col items-center">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full p-1 bg-gradient-to-b from-gray-800 to-transparent rounded-2xl shadow-2xl"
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

          {/* PANEL DE RESULTADOS */}
          <AnimatePresence>
            {analysis && (
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="mt-8 w-full group"
              >
                <div className="relative p-[1px] bg-gradient-to-r from-blue-500/50 to-purple-500/50 rounded-2xl overflow-hidden">
                  <div className="bg-[#0c0c0c]/90 backdrop-blur-xl rounded-2xl p-8 relative">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-blue-400 font-mono text-xs uppercase tracking-[0.3em] flex items-center gap-3">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                        </span>
                        Script Doctor Analysis
                      </h3>
                      <button onClick={() => setAnalysis("")} className="text-gray-600 hover:text-white transition-colors text-xs font-mono uppercase">
                        Cerrar [×]
                      </button>
                    </div>
                    <div className="text-gray-300 font-mono text-sm leading-relaxed whitespace-pre-wrap">
                      {analysis}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}
    </main>
  );
}