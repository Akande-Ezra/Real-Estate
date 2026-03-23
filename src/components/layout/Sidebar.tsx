"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, Heart, LayoutDashboard, Settings, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
  { name: "Overview", href: "/", icon: LayoutDashboard },
  { name: "Discover", href: "/listings", icon: Compass },
  { name: "Saved Homes", href: "/saved", icon: Heart },
  { name: "Agencies", href: "/agencies", icon: Building2 },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-border bg-card/50 backdrop-blur-xl hidden lg:flex flex-col h-screen sticky top-0 shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/20">
          <Home className="h-6 w-6" />
        </div>
        <span className="text-xl font-bold tracking-tight">Estatery</span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors duration-200 group ${
                isActive ? "text-primary font-medium" : "text-foreground/70 hover:text-foreground hover:bg-foreground/5"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-primary/10 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className={`h-5 w-5 z-10 transition-colors ${isActive ? "text-primary" : "text-foreground/50 group-hover:text-foreground/80"}`} />
              <span className="z-10">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border mt-auto">
        <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-foreground/70 hover:text-foreground hover:bg-foreground/5 transition-colors w-full text-left">
          <Settings className="h-5 w-5 text-foreground/50" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
}
