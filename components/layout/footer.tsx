import Link from "next/link";
import { Container } from "@/components/layout/container";

const columns = [
  ["Product", "Templates", "Pricing", "Security"],
  ["Resources", "Docs", "Blog", "Support"],
  ["Company", "Enterprise", "Community", "Updates"]
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 py-10">
      <Container className="grid gap-8 md:grid-cols-[1.5fr_2fr]">
        <div>
          <div className="text-lg font-semibold">OneAtlas.dev</div>
          <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
            AI-native runtime infrastructure for operational apps that remain editable after generation.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3">
          {columns.map(([title, ...links]) => (
            <div key={title}>
              <div className="text-sm font-medium text-white">{title}</div>
              <div className="mt-3 grid gap-2">
                {links.map((link) => (
                  <Link className="text-sm text-slate-400 transition hover:text-white" href={`/${link.toLowerCase()}`} key={link}>
                    {link}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </footer>
  );
}
