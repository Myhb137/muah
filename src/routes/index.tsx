import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { LoveMessage } from "@/components/LoveMessage";
import { Details } from "@/components/Details";
import { Apology } from "@/components/Apology";
import { Relationship } from "@/components/Relationship";
import { Final } from "@/components/Final";
import { Forgive } from "@/components/Forgive";
import { Particles } from "@/components/Particles";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "For You — An Apology" },
      { name: "description", content: "A small, honest place to say I'm sorry — and to remind you how loved you are." },
      { property: "og:title", content: "For You — An Apology" },
      { property: "og:description", content: "A small, honest place to say I'm sorry — and to remind you how loved you are." },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Dancing+Script:wght@500;600;700&family=Inter:wght@300;400;500&display=swap",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative bg-romantic min-h-screen overflow-hidden">
      <Particles />
      <div className="relative z-10">
        <Hero />
        <LoveMessage />
        <Details />
        <Apology />
        <Relationship />
        <Final />
        <Forgive />
        <footer className="relative px-6 py-16 text-center">
          <p className="font-script text-2xl" style={{ color: "var(--blush)" }}>
            Made with love, regret, and hope.
          </p>
        </footer>
      </div>
    </main>
  );
}
