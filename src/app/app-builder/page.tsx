import { AppStackSelector } from "@/modules/builder/components/AppStackSelector"
import { ScalingConfig } from "@/modules/architecture/components/ScalingConfig"
import { GenerateButton } from "@/modules/builder/components/GenerateButton"

export const metadata = {
  title: 'App Stack Builder | DefineUrStack',
  description: 'Select your mobile app stack and architecture to generate a production blueprint.',
}

export default function AppBuilderPage() {
  return (
    <main className="container mx-auto max-w-7xl 2xl:max-w-[1600px] py-8 md:py-12 px-4 md:px-6 lg:px-8 space-y-8 md:space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight lg:text-5xl">
          Define Your App Stack
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Choose your mobile technologies, configure your backend scaling, and generate the perfect cross-platform architecture blueprint.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 xl:grid-cols-5 gap-6 md:gap-8 lg:gap-12">
        {/* Left Column: Stack Selection */}
        <div className="lg:col-span-3 xl:col-span-4 space-y-10 md:space-y-12">
          <section>
            <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-sm">1</span>
              App Technology Stack
            </h2>
            <AppStackSelector />
          </section>

          <section>
            <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-primary text-sm">2</span>
              Backend Parameters
            </h2>
            <ScalingConfig />
          </section>
        </div>

        {/* Right Column: Generate Action & Sticky Summary */}
        <div className="lg:col-span-1 space-y-8">
          <div className="sticky top-8">
            <GenerateButton />
          </div>
        </div>
      </div>
    </main>
  )
}
