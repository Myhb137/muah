import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  children,
  className = "",
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative px-6 py-32 md:py-40 ${className}`}>
      <div className="max-w-4xl mx-auto relative z-10">
        {(eyebrow || title) && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="mb-16 text-center"
          >
            {eyebrow && (
              <p className="font-script text-2xl mb-4" style={{ color: "var(--blush)" }}>
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="font-serif text-4xl md:text-6xl text-gradient-romantic italic leading-tight">
                {title}
              </h2>
            )}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
