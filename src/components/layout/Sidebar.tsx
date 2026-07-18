import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { FileText, Clock, Server, Layers, Calculator, History, Cloud, Plug, Sparkles } from "lucide-react";

const navItems = [
  { label: "AI Stack Recommender", href: "/ai-assistant", icon: <Sparkles className="w-5 h-5" /> },
  { label: "Web Application", href: "/builder", icon: <Layers className="w-5 h-5" /> },
  { label: "Mobile App", href: "/app-builder", icon: <Server className="w-5 h-5" /> },
  { label: "Cost Estimator", href: "/cost-estimator", icon: <Calculator className="w-5 h-5" /> },
  { label: "Server & Deployment", href: "/deployment", icon: <Cloud className="w-5 h-5" /> },
  { label: "Blueprint History", href: "/history", icon: <History className="w-5 h-5" /> },
];

export const Sidebar = () => {

  return (
    <aside className="w-16 md:w-64 border-r border-border h-full min-h-screen bg-background/50 flex flex-col p-2 md:p-6 space-y-6 flex-shrink-0 relative z-10 backdrop-blur-md transition-all duration-300">
      
      {/* Brand Header */}
      <div className="flex items-center justify-center md:justify-start space-x-2 pb-4 border-b border-border/50">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-black text-xl shrink-0">
          S
        </div>
        <span className="font-extrabold text-lg tracking-tight hidden md:block">defineUrStack</span>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col space-y-2 pt-2">
        <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 hidden md:block">Builders</div>
        {navItems.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="group block"
            title={item.label}
          >
            <div className="flex items-center justify-center md:justify-start border border-transparent rounded-md p-2 md:px-3 md:py-2 text-sm text-foreground/80 font-medium hover:bg-primary/10 hover:text-primary transition-all duration-200">
              <span className="shrink-0 md:mr-3">{item.icon}</span>
              <span className="hidden md:block whitespace-nowrap">{item.label}</span>
            </div>
          </Link>
        ))}
      </nav>

      <nav className="flex flex-col space-y-2 pt-6">
        <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2 hidden md:block">Agent Integration</div>
        <Link href="/mcp-agent" className="group block" title="Connect Your Agent">
          <div className="flex items-center justify-center md:justify-start border border-transparent rounded-md p-2 md:px-3 md:py-2 text-sm text-foreground/80 font-medium hover:bg-primary/10 hover:text-primary transition-all duration-200">
            <Plug className="w-5 h-5 shrink-0 md:mr-3" />
            <span className="hidden md:block whitespace-nowrap">Connect Your Agent</span>
          </div>
        </Link>
      </nav>



    </aside>
  );
};
