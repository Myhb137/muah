import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import confetti from "canvas-confetti";

function launchCelebration() {
  const end = Date.now() + 2500;
  const colors = ["#ff8fb8", "#ffd1e0", "#c9a8ff", "#fff0e0"];
  (function frame() {
    confetti({ particleCount: 4, angle: 60, spread: 70, origin: { x: 0, y: 0.7 }, colors });
    confetti({ particleCount: 4, angle: 120, spread: 70, origin: { x: 1, y: 0.7 }, colors });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();

  // Heart burst
  const heart = confetti.shapeFromText({ text: "♥", scalar: 2 });
  confetti({
    particleCount: 40,
    spread: 100,
    startVelocity: 45,
    scalar: 2,
    shapes: [heart],
    colors: ["#ff6b9d", "#ffb3d1"],
    origin: { y: 0.6 },
  });
}

export function Forgive() {
  const [accepted, setAccepted] = useState(false);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const dodgeNo = () => {
    setNoPos({
      x: (Math.random() - 0.5) * 360,
      y: (Math.random() - 0.5) * 200,
    });
  };

  const handleYes = () => {
    setAccepted(true);
    launchCelebration();
    setTimeout(launchCelebration, 800);
  };

  const replay = () => {
    setAccepted(false);
    setNoPos({ x: 0, y: 0 });
  };

  return (
    <section id="forgive" className="relative px-6 py-40">
      <div className="max-w-2xl mx-auto relative">
        {/* glow */}
        <div className="absolute inset-0 animate-pulse-glow blur-3xl" style={{ background: "radial-gradient(circle, var(--glow), transparent 60%)" }} />

        <AnimatePresence mode="wait">
          {!accepted ? (
            <motion.div
              key="ask"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8 }}
              className="glass rounded-[2rem] p-10 md:p-14 text-center relative z-10"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <h2 className="font-serif text-4xl md:text-5xl text-gradient-romantic italic leading-tight">
                Can you forgive me this time?
              </h2>
              <p className="mt-6 font-serif text-lg md:text-xl text-foreground/85 leading-relaxed">
                I know I can be stupid sometimes…<br />
                but losing you would be the dumbest thing I could ever do.
              </p>

              <div className="relative mt-12 h-32 flex items-center justify-center gap-6">
                <button
                  onClick={handleYes}
                  className="btn-glow rounded-full px-10 py-4 text-lg font-medium text-primary-foreground"
                >
                  Yes ❤️
                </button>
                <motion.button
                  onMouseEnter={dodgeNo}
                  onFocus={dodgeNo}
                  onClick={dodgeNo}
                  animate={{ x: noPos.x, y: noPos.y, rotate: noPos.x * 0.05 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="rounded-full px-8 py-4 text-lg font-medium glass text-foreground/70"
                >
                  No 💔
                </motion.button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="yes"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1 }}
              className="glass rounded-[2rem] p-10 md:p-14 text-center relative z-10"
              style={{ boxShadow: "var(--shadow-glow)" }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="text-6xl mb-6"
              >
                🤍
              </motion.div>
              <h2 className="font-serif text-3xl md:text-5xl text-gradient-romantic italic leading-tight">
                I promise to love you better,<br />understand you better,<br />and never make you feel ignored again.
              </h2>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 1 }}
                className="mt-10 font-script text-3xl md:text-4xl"
                style={{ color: "var(--blush)" }}
              >
                You are stuck with me now 🤍
              </motion.p>
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2 }}
                onClick={replay}
                className="mt-10 text-sm uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors"
              >
                replay ✨
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
