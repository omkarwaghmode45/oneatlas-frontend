"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { primaryNav, resourcesNav, communityNav } from "@/config/navigation";
import { useNavigationStore } from "@/store/navigation-store";
import { NavDropdown } from "./nav-dropdown";

export function Navbar() {
  const { mobileOpen, setMobileOpen } = useNavigationStore();

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#060912]/78 backdrop-blur-2xl supports-[backdrop-filter]:bg-[#060912]/68">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 rounded-md font-semibold text-white focus-visible:outline-offset-4" aria-label="OneAtlas.dev home">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-atlas-primary text-sm shadow-lg shadow-atlas-primary/30">OA</span>
          <span>OneAtlas.dev</span>
        </Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          {primaryNav.map((item) => (
            <Link key={item.label} className="premium-link rounded-md px-2 py-2 text-sm text-slate-300 transition hover:bg-white/[.04] hover:text-white" href={item.href}>
              {item.label}
            </Link>
          ))}
          <NavDropdown label="Resources" items={resourcesNav} />
          <NavDropdown label="Community" items={communityNav} />
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Button variant="ghost" asChild><Link href="/login">Login</Link></Button>
          <Button asChild><Link href="/#builder">Start Building</Link></Button>
        </div>
        <button className="rounded-md border border-white/10 bg-white/[.04] p-2 text-slate-200 transition hover:bg-white/[.08] lg:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation" aria-expanded={mobileOpen}>
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {mobileOpen ? (
        <div className="border-t border-white/10 bg-[#070a12]/98 px-4 py-4 shadow-operational lg:hidden">
          <div className="grid gap-1">
            {[...primaryNav, ...resourcesNav, ...communityNav].map((item) => (
              <Link key={item.label} href={item.href} className="rounded-md px-3 py-2 text-sm text-slate-300 hover:bg-white/[.06] hover:text-white" onClick={() => setMobileOpen(false)}>
                {item.label}
              </Link>
            ))}
          </div>
          <Button className="mt-4 w-full" asChild><Link href="/#builder">Start Building</Link></Button>
        </div>
      ) : null}
    </header>
  );
}
