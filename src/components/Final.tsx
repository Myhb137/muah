import { motion } from "framer-motion";

export function Final() {
  return (
    <section className="relative px-6 py-40 text-center">
      <div className="absolute inset-0 animate-pulse-glow" style={{ background: "radial-gradient(ellipse at center, var(--glow), transparent 70%)" }} />
      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl text-gradient-romantic italic leading-[1.05]"
        >
          I don't want a world<br />without you in it.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="mt-10 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          You are too important to me to lose because of one mistake.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-14"
        >
          <a
            href="#forgive"
            className="btn-glow inline-block rounded-full px-12 py-5 text-base md:text-lg font-medium text-primary-foreground tracking-wide"
          >
            Can we fix this together?
          </a>
        </motion.div>
      </div>
    </section>
  );
}
