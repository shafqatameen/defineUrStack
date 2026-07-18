import { prisma } from "@/lib/prisma"
import { notFound } from "next/navigation"
import { BlueprintViewer } from "@/modules/blueprints/components/BlueprintViewer"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"

export default async function ResultPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params
  
  let blueprint = null;
  const { mockBlueprintStorage } = await import('@/lib/prisma')

  if (resolvedParams.id.startsWith('local-')) {
    blueprint = mockBlueprintStorage[resolvedParams.id];
  } else {
    try {
      blueprint = await prisma.blueprint.findUnique({
        where: { id: resolvedParams.id }
      })
    } catch (e) {
      console.warn("Database offline while fetching blueprint.");
    }
  }

  if (!blueprint) {
    notFound()
  }

  return (
    <main className="container mx-auto py-12 px-4 space-y-8">
      <div className="flex justify-between items-center max-w-5xl mx-auto">
        <Link href="/builder">
          <Button variant="ghost">
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Builder
          </Button>
        </Link>
        <span className="text-sm text-muted-foreground">
          Generated via {blueprint.generationMode} Mode
        </span>
      </div>

      <BlueprintViewer markdown={blueprint.generatedOutput} />
    </main>
  )
}
