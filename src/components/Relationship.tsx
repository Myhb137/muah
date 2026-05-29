import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Section } from "./Section";

const START_DATE = new Date("2024-11-21T00:00:00");

const moments = [
  { label: "First Slack conversation", text: "The message that started it all." },
  { label: "Library meet", text: "A quiet place where our story got louder." },
  { label: "First kiss in the labs", text: "A secret moment between biology and physics." },
  { label: "Djamel caught us", text: "Every place we went, he was there with that knowing smile." },
  { label: "First ride together", text: "Every turn felt like a promise." },
  { label: "Security running after us", text: "The chase that made our laughter louder." },
];

function useDuration() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, now.getTime() - START_DATE.getTime());
  const s = Math.floor(diff / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

function Heart({ delay, left }: { delay: number; left: number }) {
  return (
    <motion.div
      className="absolute text-2xl"
      style={{ left: `${left}%`, bottom: 0, color: "var(--rose)" }}
      initial={{ y: 0, opacity: 0 }}
      animate={{ y: -400, opacity: [0, 1, 1, 0] }}
      transition={{ duration: 8, delay, repeat: Infinity, ease: "easeOut" }}
    >
      ♥
    </motion.div>
  );
}

export function Relationship() {
  const d = useDuration();
  const stats = [
    { label: "days", value: d.days },
    { label: "hours", value: d.hours },
    { label: "minutes", value: d.minutes },
    { label: "seconds", value: d.seconds },
  ];

  return (
    <Section eyebrow="us, in time" title="Every second with you">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <Heart key={i} delay={i * 1.1} left={(i * 13) % 100} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="glass rounded-3xl p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-6 text-center relative z-10"
          style={{ boxShadow: "var(--shadow-glow)" }}
        >
          {stats.map((s) => (
            <div key={s.label}>
              <div className="font-serif text-4xl md:text-6xl text-gradient-romantic italic tabular-nums">
                {s.value}
              </div>
              <div className="mt-2 text-xs md:text-sm uppercase tracking-[0.25em] text-muted-foreground">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>

        <div className="mt-20 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-transparent via-primary/40 to-transparent" />
          <div className="space-y-12">
            {moments.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.9, delay: i * 0.15 }}
                className={`relative pl-12 md:pl-0 md:w-1/2 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:ml-auto md:pl-12"}`}
              >
                <div
                  className="absolute top-3 w-3 h-3 rounded-full"
                  style={{
                    background: "var(--rose)",
                    boxShadow: "0 0 20px var(--glow)",
                    left: i % 2 === 0 ? "0.875rem" : "0.875rem",
                  }}
                />
                <div
                  className="hidden md:block absolute top-3 w-3 h-3 rounded-full"
                  style={
                    {
                      background: "var(--rose)",
                      boxShadow: "0 0 20px var(--glow)",
                      [i % 2 === 0 ? "right" : "left"]: "-1.4rem",
                    } as React.CSSProperties
                  }
                />
                <h3 className="font-script text-2xl md:text-3xl" style={{ color: "var(--blush)" }}>
                  {m.label}
                </h3>
                <p className="font-serif text-lg text-foreground/85 mt-1">{m.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
