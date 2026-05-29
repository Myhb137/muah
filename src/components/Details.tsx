import { motion } from "framer-motion";
import { Section } from "./Section";

const details = [
  { title: "Your smell", text: "It stays in my head long after you're gone. Like a song I can't stop humming." },
  { title: "Effortless", text: "You look beautiful without even trying. It's almost unfair." },
  { title: "Ordinary magic", text: "You make normal moments feel special. Even silence with you is something I look forward to." },
  { title: "My peace", text: "You are the quiet I come home to. The place my mind stops running." },
  { title: "My little princess", text: "Soft, kind, a little stubborn, and entirely mine to take care of." },
];

export function Details() {
  return (
    <Section eyebrow="little things" title="The things I notice about you">
      <div className="grid md:grid-cols-2 gap-6">
        {details.map((d, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className={`glass rounded-3xl p-8 md:p-10 ${i === details.length - 1 ? "md:col-span-2 md:max-w-lg md:mx-auto md:text-center" : ""}`}
            style={{ boxShadow: "var(--shadow-soft)" }}
          >
            <h3 className="font-script text-3xl mb-3" style={{ color: "var(--blush)" }}>
              {d.title}
            </h3>
            <p className="font-serif text-lg md:text-xl leading-relaxed text-foreground/85">
              {d.text}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
