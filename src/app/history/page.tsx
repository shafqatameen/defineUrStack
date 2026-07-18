import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { FileText, Clock, Server, Layers, Calculator, History } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { InfoTooltip } from "@/components/ui/info-tooltip";
import { StarButton } from "@/components/history/StarButton";

export default async function HistoryPage() {
  let blueprints: any[] = [];
  try {
    blueprints = await prisma.blueprint.findMany({
      orderBy: [
        { isStarred: 'desc' },
        { createdAt: 'desc' }
      ]
    });
  } catch (error) {
    console.warn("Database is unreachable or not configured. Falling back to empty history state.", error);
    blueprints = [];
  }

  return (
    <div className="container mx-auto py-10 px-4 max-w-6xl">
      <div className="flex items-center space-x-3 mb-8">
        <History className="w-8 h-8 text-primary" />
        <h1 className="text-3xl font-extrabold tracking-tight">Blueprint History</h1>
      </div>

      {blueprints.length === 0 ? (
        <div className="text-center py-20 bg-card/50 rounded-xl border border-border/50">
          <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
          <h2 className="text-xl font-semibold mb-6 flex items-center justify-center">
            No Blueprints Yet
            <InfoTooltip content="Generate your first architecture stack to see it here." />
          </h2>
          <Link href="/builder" className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow hover:bg-primary/90 h-9 px-4 py-2">
            Go to Builder
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blueprints.map((bp) => {
            const stack = bp.stackSelection as any;
            const title = stack?.frontend ? `${stack.frontend} + ${stack.backend}` : 'Architecture Blueprint';
            
            return (
              <Link key={bp.id} href={`/result/${bp.id}`} className="group">
                <Card className="h-full bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
                  <CardHeader className="pb-3 border-b border-border/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2 text-primary">
                        <FileText className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-wider">{bp.generationMode}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground font-medium">
                          {new Date(bp.createdAt).toLocaleDateString()}
                        </span>
                        <div className="z-10 relative">
                          <StarButton id={bp.id} isStarred={bp.isStarred} />
                        </div>
                      </div>
                    </div>
                    <CardTitle className="text-lg font-extrabold tracking-tight mt-2 capitalize truncate">
                      {title}
                    </CardTitle>
                    <CardDescription className="truncate">
                      DB: {stack?.database || 'None'} • ORM: {stack?.orm || 'None'}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-4">
                    <div className="text-sm text-muted-foreground line-clamp-3">
                      {/* Show a tiny snippet of the generated output */}
                      {bp.generatedOutput.replace(/[#*`]/g, '').substring(0, 120)}...
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
