import ToolActionBtn from "@/components/client/ToolActionBtn";
import CommonSpace from "@/components/shared/CommonSpace";
import Container from "@/components/shared/Container";
import SectionHeader from "@/components/shared/SectionHeader";
import {
  ArrowUpRight,
  Boxes,
  Image as ImageIcon,
  LayoutGrid,
  Network,
  Play,
} from "lucide-react";
import Link from "next/link";

interface ToolItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: typeof ImageIcon;
  link: string; // "#" = no live link yet (falls back to ToolActionBtn)
}

const TOOLS: ToolItem[] = [
  {
    id: "recursive-partitioner",
    title: "Recursive Partitioner",
    description:
      "Split a canvas into nested panels again and again to sketch layouts and grid compositions quickly.",
    tags: ["Layout", "Design", "Beta"],
    icon: LayoutGrid,
    link: "https://recursive-partitioner-beta.vercel.app/",
  },
  {
    id: "block-graph",
    title: "Block Graph",
    description:
      "Turn your data into clean, readable block graphs that make patterns easy to see at a glance.",
    tags: ["Data", "Visualization"],
    icon: Boxes,
    link: "https://block-graph-seven.vercel.app",
  },
  {
    id: "relationship-visualizer",
    title: "Relationship Visualizer",
    description:
      "Map how people, ideas, or entities connect to each other with an interactive relationship graph.",
    tags: ["Graph", "Visualization"],
    icon: Network,
    link: "https://relationship-visualizer.vercel.app",
  },
  {
    id: "square-video-player",
    title: "Square Video Player",
    description:
      "Play any video in a clean 1:1 frame, ready for social posts, previews, and screen recordings.",
    tags: ["Video", "Media"],
    icon: Play,
    link: "https://square-video-player.vercel.app",
  },
];

function getHost(url: string) {
  try {
    return new URL(url).host;
  } catch {
    return "";
  }
}

export default function ToolsSection() {
  return (
    <section className="relative w-full overflow-hidden bg-background transition-colors min-h-[70vh]">
      {/* soft background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 -z-0 h-72 w-[40rem] -translate-x-1/2 rounded-full bg-main/10 blur-3xl"
      />

      <CommonSpace>
        <Container>
          <div className="relative z-10">
            <SectionHeader
              subtitle="Productivity & Creativity"
              title="Tools"
              description="Discover a collection of powerful web tools designed to enhance your productivity and creativity. Each tool is built with modern technology and user experience in mind."
            />

            <div className="mb-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {TOOLS.map((tool) => {
                const Icon = tool.icon;
                const isLive = tool.link !== "#";

                return (
                  <article
                    key={tool.id}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/70 bg-card/80 p-6 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-main/50 hover:shadow-2xl hover:shadow-main/10 sm:p-7"
                  >
                    {/* hover glow */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-main/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <div className="relative">
                      {/* Icon + status */}
                      <div className="mb-6 flex items-start justify-between">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-main/20 to-main/5 text-main ring-1 ring-main/20 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                          <Icon className="h-6 w-6" />
                        </div>

                        {isLive && (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                            <span className="relative flex h-1.5 w-1.5">
                              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            </span>
                            Live
                          </span>
                        )}
                      </div>

                      {/* Title & description */}
                      <h3 className="mb-2 text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-main">
                        {tool.title}
                      </h3>
                      <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                        {tool.description}
                      </p>

                      {/* Tags */}
                      <div className="mb-6 flex flex-wrap gap-1.5">
                        {tool.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-border/60 bg-muted/70 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <div className="relative border-t border-border/60 pt-5">
                      {isLive ? (
                        <div className="flex items-center justify-between gap-3">
                          <span className="truncate text-xs text-muted-foreground">
                            {getHost(tool.link)}
                          </span>
                          <a
                            href={tool.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-main px-4 py-2 text-sm font-semibold text-white transition-all hover:gap-2.5 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-main focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                          >
                            Open tool
                            <ArrowUpRight className="h-4 w-4" />
                          </a>
                        </div>
                      ) : (
                        <ToolActionBtn toolTitle={tool.title} />
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Coming soon */}
            <div className="mx-auto max-w-md rounded-3xl border border-dashed border-border bg-card/60 p-6 text-center backdrop-blur">
              <p className="mb-1 text-sm font-bold text-foreground">
                🎉 More Tools Coming Soon! 🎉
              </p>
              <p className="text-xs text-muted-foreground">
                Have a suggestion for a new tool?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-main hover:underline"
                >
                  Let me know
                </Link>
              </p>
            </div>
          </div>
        </Container>
      </CommonSpace>
    </section>
  );
}
