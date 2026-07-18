import { CostEstimatorDashboard } from "@/components/cost-estimator/CostEstimatorDashboard"

export const metadata = {
  title: 'Cost Estimator | DefineUrStack',
  description: 'Estimate your cloud infrastructure costs across multiple providers.',
}

export default function CostEstimatorPage() {
  return (
    <div className="min-h-screen bg-[#0b0b0c] text-white">
      <main className="container mx-auto max-w-7xl 2xl:max-w-[1600px] py-8 md:py-12 px-4 md:px-6 lg:px-8 space-y-8 md:space-y-12">
        <div className="text-center space-y-4">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight lg:text-5xl text-white">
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
