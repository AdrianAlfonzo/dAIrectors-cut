"use client"; // client component in order to use state and effects

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const [isWarping, setIsWarping] = useState(false);
  const [showInput, setShowInput] = useState(false);

  const startJourney = () => {
    setIsWarping(true);
    // esperamos a que la animación de "salto" termine antes de mostrar el imput
    setTimeout(() => {
      setShowInput(true);
      setIsWarping(false);
    }, 1200);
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
            {/* titulo con glow */}
            <div className="relative group mb-8">
              <div className="absolute -inset-1 bg-gradient-to-r from-gray-600 to-gray-900 rounded-lg blur-2x1 opacity-20 group-hover:opacity-40 transition duration-1000"></div>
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

      {/* EFECTO HIPERVUELO ESTILO STAR WARS */}
      {isWarping && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden bg-black z-40">
          {[...Array(70)].map((_, i) => {
            // Calculamos un ángulo aleatorio para cada estrella
            const angle = Math.random() * Math.PI * 2;
            // La distancia inicial es 0 (el centro)
            // La distancia final es lejos (fuera de la pantalla)
            const initialDist = 0;
            const finalDist = 2000;

            return (
              <motion.div
                key={i}
                initial={{
                  x: 0,
                  y: 0,
                  width: "4px", // empieza como un punto (o línea corta)
                  height: "2px",
                  opacity: 0,
                  scale: 0.5,
                }}
                animate={{
                  //1. ANIMACION DE MOVIMIENTO: hacia afuerae desde el centro
                  x: Math.cos(angle) * finalDist,
                  y: Math.sin(angle) * finalDist,

                  //2. ANIMACION DE ACELERACION: se estira en la dirección del movimiento
                  width: ["4px", "4px", "400px"], // empieza corta, se mantiene un poco,y ¡PUM! se estira mucho
                  opacity: [0, 1, 1, 0], // aparece y luego desaparece al borde
                  scale: [0.5, 1, 1], // se agranda un poco
                }}
                className="absolute top-1/2 left-1/2 bg-white rounded-full origin-left z-50"
                style={{
                  // rota la linea para que apunte hacia la direccion del movimiento
                  rotate: `${angle * 180 / Math.PI}deg`,
                  boxShadow: "0 0 20px 2px white, 0 0 10px blue", // brillo blanco con un toque azul (tipo plasma)
                }}
                transition={{
                  duration: 0.9, // duracion del salto total
                  ease: "easeIn", // empieza lento, termina rapido
                  delay: Math.random() * 0.3, // cada estrella sale en un momento ligeramente diferente
                }}
                />
            );
          })}
          {/* flash final de luz */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.3, delay: 0.8 }}
            className="absolute inset-0 bg-white z-50"
          />
        </div>
      )}

      {/* SECCIÓN DEL INPUT (La hoja de guion) */}
      {showInput && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-4xl p-1 bg-gradient-to-b from gray-800 to-transparent rounded-2xl shadow-2xl"
        >
          <div className="bg-[#0a0a0a] rounded-xl p-8 shadow-inner relative overflow-hidden">
            {/* Efecto de ruido/textura de fondo */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>

            <textarea
              placeholder="ESCENA 1 - INTERIOR - NOCHE..."
              className="w-full h-80 bg-transparent text-gray-200 text-xl font-mono leading-relaxed placeholder-gray-700 outline-none resize-none relative z-10"
            />

            <div className="absolute bottom-4 right-8 flex items-center gap-4 text-xs font-mono text-gray-500 uppercase tracking-widest">
              <span>Draft v1.0</span>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            </div>
          </div>
        </motion.div>
      )}
    </main>
  );
}
