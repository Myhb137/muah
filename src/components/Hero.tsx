import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-24">
      <div className="absolute inset-0 animate-pulse-glow" style={{ background: "radial-gradient(ellipse at center, var(--glow), transparent 60%)" }} />
      <div className="relative z-10 max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-script text-2xl md:text-3xl text-blush mb-6"
          style={{ color: "var(--blush)" }}
        >
          for you, my love
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="font-serif text-6xl md:text-8xl lg:text-9xl leading-[1.05] text-gradient-romantic italic"
        >
          I know I hurt you…
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          I never wanted to make you feel ignored, especially on something important to you.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
          className="mt-14"
        >
          <a
            href="#message"
            className="btn-glow inline-block rounded-full px-10 py-5 text-base md:text-lg font-medium text-primary-foreground tracking-wide"
          >
            Please hear me out
          </a>
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ duration: 2, delay: 2.4 }}
          className="absolute left-1/2 -translate-x-1/2 bottom-[-120px] text-muted-foreground text-xs tracking-[0.3em] uppercase"
        >
          scroll
        </motion.div>
      </div>
    </section>
  );
}
