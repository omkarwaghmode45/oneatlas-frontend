"use client";

import Link from "next/link";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ChevronDown } from "lucide-react";
import type { NavLink } from "@/types/product";

type NavDropdownProps = {
  label: string;
  items: NavLink[];
};

export function NavDropdown({ label, items }: NavDropdownProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger className="premium-link inline-flex items-center gap-1 rounded-md px-2 py-2 text-sm text-slate-300 transition hover:bg-white/[.04] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-atlas-primary">
        {label}
        <ChevronDown className="h-3.5 w-3.5" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" sideOffset={8} className="z-50 w-[min(30rem,calc(100vw-2rem))] rounded-lg border border-white/10 bg-[#0b101b]/96 p-2 shadow-operational backdrop-blur-2xl">
        <div className="grid gap-1 sm:grid-cols-2">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <DropdownMenu.Item asChild key={item.label}>
                <Link href={item.href} className="flex gap-3 rounded-md p-3 text-left outline-none transition hover:bg-white/[.06] focus:bg-white/[.08]">
                  {Icon ? <Icon className="mt-0.5 h-4 w-4 text-atlas-cyan" /> : null}
                  <span>
                    <span className="block text-sm font-medium text-white">{item.label}</span>
                    {item.description ? <span className="mt-1 block text-xs leading-5 text-slate-400">{item.description}</span> : null}
                  </span>
                </Link>
              </DropdownMenu.Item>
            );
          })}
        </div>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
