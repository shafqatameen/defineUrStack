import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { prisma } from "@/lib/prisma";
import { FileText, Clock, Server, Layers, Calculator, History, Cloud, Plug, Sparkles } from "lucide-react";

const navItems = [
  { label: "AI Stack Recommender", href: "/ai-assistant", icon: <Sparkles className="w-4 h-4 mr-2" /> },
  { label: "Web Application", href: "/builder", icon: <Layers className="w-4 h-4 mr-2" /> },
  { label: "Mobile App", href: "/app-builder", icon: <Server className="w-4 h-4 mr-2" /> },
  { label: "Cost Estimator", href: "/cost-estimator", icon: <Calculator className="w-4 h-4 mr-2" /> },
  { label: "Server & Deployment", href: "/deployment", icon: <Cloud className="w-4 h-4 mr-2" /> },
  { label: "Blueprint History", href: "/history", icon: <History className="w-4 h-4 mr-2" /> },
];

export const Sidebar = () => {

  return (
    <aside className="w-64 border-r border-border h-full min-h-screen bg-background/50 flex flex-col p-6 space-y-6 flex-shrink-0 relative z-10 backdrop-blur-md">
      
      {/* Brand Header */}
      <div className="flex items-center space-x-2 pb-4 border-b border-border/50">
        <div className="w-8 h-8 rounded bg-primary flex items-center justify-center text-white font-black text-xl">
          S
        </div>
        <span className="font-extrabold text-lg tracking-tight">defineUrStack</span>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col space-y-2 pt-2">
        <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Builders</div>
        {navItems.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className="group block"
          >
            <div className="flex items-center border border-transparent rounded-md px-3 py-2 text-sm text-foreground/80 font-medium hover:bg-primary/10 hover:text-primary transition-all duration-200">
              {item.icon}
              {item.label}
            </div>
          </Link>
        ))}
      </nav>

      <nav className="flex flex-col space-y-2 pt-6">
        <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">Agent Integration</div>
        <Link href="/mcp-agent" className="group block">
          <div className="flex items-center border border-transparent rounded-md px-3 py-2 text-sm text-foreground/80 font-medium hover:bg-primary/10 hover:text-primary transition-all duration-200">
            <Plug className="w-4 h-4 mr-2" />
            Connect Your Agent
          </div>
        </Link>
      </nav>



    </aside>
  );
};
