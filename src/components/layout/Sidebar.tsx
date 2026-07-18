"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { FileText, Clock, Server, Layers, Calculator, History, Cloud, Plug, Sparkles, Menu, X } from "lucide-react";

const navItems = [
  { label: "AI Stack Recommender", href: "/ai-assistant", icon: <Sparkles className="w-5 h-5 mr-3" /> },
  { label: "Web Application", href: "/builder", icon: <Layers className="w-5 h-5 mr-3" /> },
  { label: "Mobile App", href: "/app-builder", icon: <Server className="w-5 h-5 mr-3" /> },
  { label: "Cost Estimator", href: "/cost-estimator", icon: <Calculator className="w-5 h-5 mr-3" /> },
  { label: "Server & Deployment", href: "/deployment", icon: <Cloud className="w-5 h-5 mr-3" /> },
  { label: "Blueprint History", href: "/history", icon: <History className="w-5 h-5 mr-3" /> },
];

export const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  // Close sidebar on navigation on mobile
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <>
      {/* Mobile Top Navigation */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border/50 bg-background/80 backdrop-blur-xl shrink-0 z-40 relative">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-black text-xl shrink-0 shadow-sm shadow-primary/20">
            S
          </div>
          <span className="font-extrabold text-lg tracking-tight">defineUrStack</span>
        </Link>
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="p-2 -mr-2 text-foreground/80 hover:text-primary hover:bg-primary/10 rounded-md transition-colors"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Backdrop for Mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Drawer (Mobile) & Fixed Sidebar (Desktop) */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 md:w-64 lg:w-72 border-r border-border h-full bg-background/95 md:bg-background/50 flex flex-col p-6 space-y-6 flex-shrink-0 backdrop-blur-2xl transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 shadow-2xl md:shadow-none",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        
        {/* Brand Header (Desktop Only) */}
        <Link href="/" className="hidden md:flex items-center space-x-2 pb-4 border-b border-border/50">
          <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-black text-xl shrink-0 shadow-sm shadow-primary/20">
            S
          </div>
          <span className="font-extrabold text-lg tracking-tight">defineUrStack</span>
        </Link>

        {/* Navigation Links */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-200 dark:scrollbar-thumb-neutral-800 -mx-2 px-2 pb-6">
          <nav className="flex flex-col space-y-2 pt-2">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Builders</div>
            {navItems.map((item, index) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={index}
                  href={item.href}
                  className="group block"
                >
                  <div className={cn(
                    "flex items-center border border-transparent rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200",
                    isActive 
                      ? "bg-primary/10 text-primary border-primary/20" 
                      : "text-foreground/70 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 hover:text-foreground"
                  )}>
                    <span className={cn("shrink-0 transition-colors", isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground")}>
                      {item.icon}
                    </span>
                    {item.label}
                  </div>
                </Link>
              )
            })}
          </nav>

          <nav className="flex flex-col space-y-2 pt-8">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Agent Integration</div>
            <Link href="/mcp-agent" className="group block">
              <div className={cn(
                "flex items-center border border-transparent rounded-xl px-3 py-2.5 text-sm font-semibold transition-all duration-200",
                pathname === "/mcp-agent" 
                  ? "bg-primary/10 text-primary border-primary/20" 
                  : "text-foreground/70 hover:bg-neutral-100 dark:hover:bg-neutral-800/50 hover:text-foreground"
              )}>
                <span className={cn("shrink-0 transition-colors", pathname === "/mcp-agent" ? "text-primary" : "text-muted-foreground group-hover:text-foreground")}>
                  <Plug className="w-5 h-5 mr-3" />
                </span>
                Connect Your Agent
              </div>
            </Link>
          </nav>
        </div>
      </aside>
    </>
  );
};
