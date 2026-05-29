import { motion } from "framer-motion";
import { Section } from "./Section";

const lines = [
  "I understand why you got hurt.",
  "I understand why you cried.",
  "I understand why you felt ignored — because, in that moment, you were.",
  "I was careless. Not cruel, not uninterested — just careless. And you deserve so much more than careless.",
  "I never wanted to hurt your feelings. Especially not over something that mattered to you, on a day that mattered to you.",
  "And I really, truly don't want to lose you over one stupid mistake.",
];

export function Apology() {
  return (
    <Section eyebrow="honestly" title="I'm sorry. I mean it." className="bg-romantic">
      <div className="glass rounded-[2rem] p-10 md:p-16" style={{ boxShadow: "var(--shadow-soft)" }}>
        <div className="space-y-6">
          {lines.map((line, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.9, delay: i * 0.18 }}
              className="font-script text-2xl md:text-3xl text-foreground/95 leading-relaxed"
            >
              {line}
            </motion.p>
          ))}
        </div>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 1.4 }}
          className="mt-10 text-right font-serif italic text-lg text-muted-foreground"
        >
          — yours, always
        </motion.p>
      </div>
    </Section>
  );
}
