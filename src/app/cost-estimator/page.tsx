import { PricingMatrix } from "@/components/cost-estimator/PricingMatrix"
import { CostProjections } from "@/components/cost-estimator/CostProjections"
import { TierSwitch } from "@/components/cost-estimator/TierSwitch"

export const metadata = {
  title: 'Cost Estimator | DefineUrStack',
  description: 'Estimate your cloud infrastructure costs across multiple providers.',
}

export default function CostEstimatorPage() {
  return (
    <main className="container mx-auto max-w-5xl py-12 px-4 space-y-12">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
          Cost & Cloud Estimator
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Compare multi-cloud pricing in real-time and project your scaling costs to find the most efficient architecture.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left/Main Column: Pricing Matrix */}
        <div className="lg:col-span-2 space-y-8">
          <PricingMatrix />
        </div>

        {/* Right Column: Cost Projections & Tier */}
        <div className="lg:col-span-1 space-y-8">
          <section className="bg-black/50 p-6 rounded-2xl border border-white/10 shadow-xl">
            <h2 className="text-xl font-bold tracking-tight mb-4 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-primary text-sm">3</span>
              Architecture Type
            </h2>
            <div className="space-y-6">
              <TierSwitch />
              <CostProjections />
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
