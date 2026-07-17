import { CostEstimatorDashboard } from "@/components/cost-estimator/CostEstimatorDashboard"

export const metadata = {
  title: 'Cost Estimator | DefineUrStack',
  description: 'Estimate your cloud infrastructure costs across multiple providers.',
}

export default function CostEstimatorPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      <main className="container mx-auto max-w-[1400px] py-12 px-4 space-y-12">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl text-white">
            Cost & Cloud Estimator
          </h1>
          <p className="text-xl text-neutral-400">
            Compare multi-cloud pricing in real-time and project your scaling costs to find the most efficient architecture.
          </p>
        </div>

        <CostEstimatorDashboard />
      </main>
    </div>
  )
}
