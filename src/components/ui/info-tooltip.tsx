"use client";

import React from "react";
import { Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from "@/components/ui/tooltip";

interface InfoTooltipProps {
  content: React.ReactNode;
}

export const InfoTooltip: React.FC<InfoTooltipProps> = ({ content }) => {
  return (
    <TooltipProvider delay={200}>
      <Tooltip>
        <TooltipTrigger type="button" className="inline-flex items-center ml-1.5 focus:outline-none">
          <Info className="w-3.5 h-3.5 text-neutral-500 hover:text-neutral-300 transition-colors" />
        </TooltipTrigger>
        <TooltipContent 
          className="bg-[#18181b] border border-neutral-800 text-neutral-200 rounded-md text-xs px-3 py-2 max-w-[280px] shadow-xl leading-relaxed"
          sideOffset={6}
        >
          {content}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
