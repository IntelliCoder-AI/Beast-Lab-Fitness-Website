"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  FlaskConical,
  LayoutDashboard,
  Dumbbell,
  BarChart3,
  CreditCard,
  Bell,
  User,
  LogOut,
  ChevronLeft,
  Menu,
} from "lucide-react";

const sidebarLinks = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Overview" },
  { href: "/dashboard", icon: Dumbbell, label: "Programs", badge: "4" },
  { href: "/dashboard", icon: BarChart3, label: "Progress" },
  { href: "/dashboard", icon: CreditCard, label: "Subscription" },
  { href: "/dashboard", icon: Bell, label: "Notifications", badge: "3" },
  { href: "/dashboard", icon: User, label: "Profile" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("beast-lab-user");
    router.push("/");
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-4 py-6 flex items-center gap-2">
        <FlaskConical className="w-7 h-7 text-champagne flex-shrink-0" />
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-heading text-lg font-semibold text-ivory whitespace-nowrap"
          >
            BEAST <span className="text-champagne">LAB</span>
          </motion.span>
        )}
      </div>

      {/* Nav Links */}
      <nav className="flex-1 px-3 space-y-1">
        {sidebarLinks.map((link) => {
          const isActive = pathname === link.href && link.label === "Overview";
          return (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all duration-300 group ${
                isActive
                  ? "bg-champagne/10 text-champagne"
                  : "text-foreground-muted hover:text-ivory hover:bg-charcoal-light/50"
              }`}
            >
              <link.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-champagne" : "group-hover:text-ivory"}`} />
              {!collapsed && (
                <span className="flex-1">{link.label}</span>
              )}
              {!collapsed && link.badge && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-champagne/15 text-champagne font-semibold">
                  {link.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-card-border">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-foreground-muted hover:text-red-400 hover:bg-red-400/5 transition-all duration-300 w-full"
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col border-r border-card-border bg-charcoal transition-all duration-300 ${
          collapsed ? "w-[70px]" : "w-[250px]"
        }`}
      >
        <SidebarContent />
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute top-6 right-0 translate-x-1/2 w-6 h-6 rounded-full bg-charcoal-light border border-card-border flex items-center justify-center text-foreground-muted hover:text-champagne hover:border-champagne/40 transition-all duration-300 z-10 hidden lg:flex"
          style={{ left: collapsed ? "70px" : "250px" }}
          aria-label="Toggle sidebar"
        >
          <ChevronLeft
            className={`w-3 h-3 transition-transform duration-300 ${
              collapsed ? "rotate-180" : ""
            }`}
          />
        </button>
      </aside>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed left-0 top-0 bottom-0 w-[250px] bg-charcoal border-r border-card-border z-50 lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex items-center justify-between px-6 py-4 border-b border-card-border bg-charcoal/50">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setMobileOpen(true)}
              className="lg:hidden text-foreground-muted hover:text-champagne transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="font-heading text-xl font-semibold text-ivory">
              Dashboard
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Bell className="w-5 h-5 text-foreground-muted hover:text-champagne transition-colors cursor-pointer" />
              <div className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-champagne" />
            </div>
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-champagne to-bronze flex items-center justify-center">
              <span className="text-xs font-bold text-charcoal">BL</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
