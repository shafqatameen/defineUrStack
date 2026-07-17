import { DeploymentSelector } from "@/modules/deployment/components/DeploymentSelector"
import { GenerateDeploymentButton } from "@/modules/deployment/components/GenerateDeploymentButton"

export const metadata = {
  title: 'Deployment Pipeline | DefineUrStack',
  description: 'Configure your deployment pipeline and generate production-ready scripts.',
}

export default function DeploymentPage() {
  return (
    <main className="container mx-auto max-w-5xl py-12 px-4 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          Configure Your Deployment Pipeline
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Choose your hosting provider, delivery method, and execution engine to generate production-ready deployment scripts.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stack Selection */}
        <div className="lg:col-span-2 space-y-8">
          <section>
            <h2 className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-100 text-indigo-700 text-sm">1</span>
              Deployment Architecture
            </h2>
            <DeploymentSelector />
          </section>
        </div>

        {/* Right Column: Generate Action & Sticky Summary */}
        <div className="lg:col-span-1 space-y-8">
          <GenerateDeploymentButton />
        </div>
      </div>
    </main>
  )
}
