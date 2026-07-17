"use client";

import React, { useTransition } from "react";
import { Star } from "lucide-react";
import { toggleBlueprintStar } from "@/app/history/actions";

interface StarButtonProps {
  id: string;
  isStarred: boolean;
}

export const StarButton: React.FC<StarButtonProps> = ({ id, isStarred }) => {
  const [isPending, startTransition] = useTransition();

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent link navigation
    e.stopPropagation();
    
    startTransition(async () => {
      await toggleBlueprintStar(id, isStarred);
    });
  };

  return (
    <button
      onClick={handleToggle}
      disabled={isPending}
      className={`p-1.5 rounded-full transition-colors ${
        isStarred
          ? "bg-amber-100 text-amber-500 hover:bg-amber-200"
          : "text-neutral-400 hover:text-amber-500 hover:bg-neutral-100/10"
      }`}
      aria-label={isStarred ? "Unstar blueprint" : "Star blueprint"}
    >
      <Star 
        className="w-5 h-5" 
        fill={isStarred ? "currentColor" : "none"} 
      />
    </button>
  );
};
