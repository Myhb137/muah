import { motion } from "framer-motion";
import { Section } from "./Section";

const paragraphs = [
  "I love you. Not in the casual way people throw the word around, but in the quiet, certain way that has settled into the corners of my life. You are the one for me. I don't doubt that, not for a second.",
  "I study math, and somehow I still manage to be stupid sometimes. I can solve for things that don't exist, yet I missed something that did — you, reaching out, sharing a small piece of your day with me.",
  "You know my flaws better than anyone, and you stay anyway. That alone is a kind of love I'm not sure I deserve, but I promise I'll keep trying to.",
  "You are my favorite person in the world. When we're together, it genuinely feels like we're the best version of ourselves — like nothing else outside us matters.",
  "Your presence changes my entire mood. A single message from you can rewrite an entire bad day. Without you, things feel quieter in a way I don't like. Emptier. Less.",
];

export function LoveMessage() {
  return (
    <Section id="message" eyebrow="the truth is" title="You are the one for me">
      <div className="space-y-8">
        {paragraphs.map((p, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 1, delay: i * 0.15 }}
            className="font-serif text-xl md:text-2xl leading-relaxed text-foreground/90 text-center max-w-3xl mx-auto"
          >
            {p}
          </motion.p>
        ))}
      </div>
    </Section>
  );
}
