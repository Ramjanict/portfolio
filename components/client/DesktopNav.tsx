"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  href: string;
}

export default function DesktopNav({ navItems }: { navItems: NavItem[] }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Main navigation"
      className="hidden items-center gap-1 rounded-full border border-rose-100/80 bg-[#faf7f6] p-1.5 backdrop-blur-sm md:flex
                 dark:border-transparent dark:bg-[#333448]"
    >
      {navItems.map((item) => {
        const isActive =
          pathname === item.href ||
          (item.href !== "/" && pathname.startsWith(item.href));

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={`rounded-full px-4 py-1.5 text-sm transition-all duration-200 ${
              isActive
                ? "border border-rose-100/80 bg-white font-semibold text-slate-900 shadow-sm dark:border-transparent dark:bg-black/30 dark:text-white dark:shadow-none"
                : "border border-transparent font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
