import { StackSelector } from "@/modules/builder/components/StackSelector"
import { ScalingConfig } from "@/modules/architecture/components/ScalingConfig"
import { GenerateButton } from "@/modules/builder/components/GenerateButton"
export const metadata = {
  title: 'Stack Builder | DefineUrStack',
  description: 'Select your tech stack and architecture to generate a production blueprint.',
}

export default function BuilderPage() {
  return (
    <main className="container mx-auto max-w-7xl 2xl:max-w-[1600px] py-8 md:py-12 px-4 md:px-6 lg:px-8 space-y-8 md:space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight lg:text-5xl">
          Define Your Stack
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Choose your technologies, configure your expected load, and let us generate the perfect production architecture blueprint for you.
        </p>
      </div>

      <div className="space-y-12 md:space-y-16">
        <section>
          <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 text-sm">1</span>
            Technology Stack
          </h2>
          <StackSelector />
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 text-sm">2</span>
            Architecture Parameters
          </h2>
          <ScalingConfig />
        </section>

        <section className="flex justify-center pt-8 border-t border-border/40">
          <div className="w-full max-w-xl">
            <GenerateButton />
          </div>
        </section>
      </div>
    </main>
  )
}
