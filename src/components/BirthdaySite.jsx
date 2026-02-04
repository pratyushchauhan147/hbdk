"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

// Background Decorations
const StaticDecor = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[radial-gradient(circle_at_center,_#fce7f3_0%,_#f472b6_100%)]">
      {["🎈", "💖", "✨"].map((emoji, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{
            y: [0, -20, 0],
            opacity: 0.15,
            x: i % 2 === 0 ? [0, 15, 0] : [0, -15, 0],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: i }}
          className="absolute text-[15rem] md:text-[25rem] select-none"
          style={{
            top: i === 0 ? "5%" : i === 1 ? "55%" : "25%",
            left: i === 0 ? "-10%" : i === 1 ? "75%" : "35%",
          }}
        >
          {emoji}
        </motion.div>
      ))}
    </div>
  );
};

export default function BirthdayProject() {
  const [stage, setStage] = useState("opening");
  const [cakeCount, setCakeCount] = useState(0);
  const [cakePos, setCakePos] = useState({ top: "45%", left: "45%" });

  const birthdayMusicRef = useRef(null);
  const popSoundRef = useRef(null);

  useEffect(() => {
    birthdayMusicRef.current = new Audio("/sounds/birthday.mp3");
    popSoundRef.current = new Audio("/sounds/pop.mp3");
  }, []);

  const fireConfetti = (count = 100) => {
    confetti({
      particleCount: count,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#ec4899", "#ffffff", "#fbcfe8"],
    });
  };

  useEffect(() => {
    if (stage === "opening") fireConfetti(150);

    if (stage === "win" && birthdayMusicRef.current) {
      birthdayMusicRef.current.loop = true;
      birthdayMusicRef.current.volume = 0.6;
      birthdayMusicRef.current.play().catch(() => {});
    }
  }, [stage]);

  const handleCakeClick = () => {
    if (popSoundRef.current) popSoundRef.current.play();

    if (cakeCount < 9) {
      setCakeCount((prev) => prev + 1);
      setCakePos({
        top: `${20 + Math.random() * 60}%`,
        left: `${10 + Math.random() * 80}%`,
      });
    } else {
      setStage("win");
      fireConfetti(400);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden font-sans">
      <StaticDecor />

      <AnimatePresence mode="wait">
        {/* OPENING */}
        {stage === "opening" && (
          <motion.div
            key="opening"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="z-10 flex flex-col items-center max-w-5xl px-4 text-center"
          >
            <h1 className="text-6xl md:text-8xl font-black text-white drop-shadow-xl mb-6">
              Happy Birthday <br />
              <span className="font-['Great_Vibes',cursive] text-pink-100 italic">
                Kanchan
              </span>
            </h1>

            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {[1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  initial={{ rotate: i % 2 === 0 ? -5 : 5 }}
                  whileHover={{ rotate: 0, scale: 1.05 }}
                  className="w-28 h-36 md:w-44 md:h-56 bg-white p-2 shadow-xl border-b-[12px] border-white"
                >
                  <img src={`/images/memory${i}.jpg`} alt="Memory" className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>

            <button
              onClick={() => setStage("game")}
              className="bg-white text-pink-600 px-14 py-4 rounded-full text-2xl font-black shadow-lg hover:scale-110 active:scale-95 transition-transform border-b-4 border-pink-200"
            >
              Unlock Surprise! 🎀
            </button>
          </motion.div>
        )}

        {/* GAME */}
        {stage === "game" && (
          <motion.div key="game" className="z-10 w-full h-screen relative overflow-hidden">
            <div className="absolute top-10 w-full text-center z-20">
              <h2 className="text-white text-4xl font-black drop-shadow-lg font-['Playfair_Display']">
                Find the Cake among the memories!
              </h2>
              <p className="text-pink-100 font-bold tracking-widest mt-2">
                CAUGHT: {cakeCount}/10 🎂
              </p>
            </div>

            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
                  y: [Math.random() * window.innerHeight, Math.random() * window.innerHeight],
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                className="absolute w-24 h-24 md:w-40 md:h-40 rounded-full border-4 border-white/40 overflow-hidden opacity-40 grayscale"
              >
                <img src={`/images/face${(i % 5) + 1}.jpg`} className="w-full h-full object-cover" alt="face" />
              </motion.div>
            ))}

            <motion.button
              onClick={handleCakeClick}
              style={{ top: cakePos.top, left: cakePos.left }}
              animate={{ scale: Math.max(0.5, 1.2 - cakeCount * 0.08), rotate: [0, 15, -15, 0] }}
              className="absolute text-8xl z-30 cursor-pointer select-none drop-shadow-2xl"
            >
              🎂
            </motion.button>
          </motion.div>
        )}

        {/* WIN */}
        {stage === "win" && (
          <motion.div key="win" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="z-10 inset-0 fixed flex items-center justify-center bg-white/40 overflow-hidden">
            
            {/* Floating Memories */}
            <div className="absolute inset-0 z-0 pointer-events-none">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div
                  key={i}
                  initial={{ x: `${(Math.random() - 0.5) * 80}vw`, y: "110vh", opacity: 0 }}
                  animate={{ y: ["110vh", "-20vh"], opacity: [0, 0.45, 0], rotate: [0, 15, -15, 0] }}
                  transition={{ duration: 12 + i * 2, repeat: Infinity, ease: "linear", delay: i * 1.5 }}
                  className="absolute w-44 h-60 md:w-64 md:h-80 bg-white p-2 shadow-2xl border-b-[20px] border-white"
                >
                  <img src={`/images/final${i}.jpg`} className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>

            {/* Soft Final Text */}
            <div className="z-10 text-center px-4 max-w-4xl relative">
              <h1 className="text-4xl md:text-6xl text-white/90 drop-shadow-lg tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
                Happy Birthday
              </h1>

              <h2 className="text-5xl md:text-7xl text-white mt-2 drop-shadow-md" style={{ fontFamily: "'Great Vibes', cursive" }}>
                Kanchan ✨
              </h2>

              <div className="bg-white/70 backdrop-blur-md p-8 rounded-[40px] border-2 border-white shadow-2xl mt-8">
                <p className="text-gray-700 text-xl md:text-2xl leading-relaxed font-['Great_Vibes']">
                  "From our nervous first year of college till being the absolute best,
                  in every memory we've made, you are my favorite highlight.
                  I'm so lucky to have a friend like you!"
                </p>
              </div>

              <div className="flex justify-center gap-10 text-6xl mt-6">
                {["🤍", "🥂", "🌸"].map((e, i) => (
                  <motion.span key={i} animate={{ y: [0, -15, 0] }} transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}>
                    {e}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
