"use client"

import { useState, useMemo, useEffect } from "react"
import { Zap, HardDrive, Activity, Shield } from "lucide-react"

// ── Exported types ──────────────────────────────────────────────────
export type ArchSummary = {
  dau: number
  peakRps: number
  bandwidthMBps: number
  annualStorageTB: number
  sla: string
  scaleProfile: string
  scaleColor: string
  p99LatencyMs: number
  regions: "single" | "multi"
  recommendations: string[]
}

export function fmtNum(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(1)}B`
  if (n >= 1e6) return `${(n / 1e6).toFixed(1)}M`
  if (n >= 1e3) return `${(n / 1e3).toFixed(1)}K`
  if (n < 1 && n > 0) return n.toFixed(2)
  return n.toFixed(1)
}

function getScale(rps: number): { label: string; color: string } {
  if (rps < 10) return { label: "Tiny", color: "#94a3b8" }
  if (rps < 100) return { label: "Small", color: "#22c55e" }
  if (rps < 1_000) return { label: "Medium", color: "#f59e0b" }
  if (rps < 10_000) return { label: "Large", color: "#f97316" }
  if (rps < 100_000) return { label: "XL", color: "#ef4444" }
  return { label: "Hyper-Scale", color: "#a855f7" }
}

function SliderRow({
  label, display, value, min, max, step, onChange,
}: {
  label: string; display: string; value: number
  min: number; max: number; step: number
  onChange: (v: number) => void
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between items-center">
        <span className="text-xs font-semibold text-slate-600">{label}</span>
        <span className="text-xs font-bold text-[#ff6600] tabular-nums min-w-[80px] text-right">{display}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full cursor-pointer h-1.5 rounded-full"
        style={{ accentColor: "#ff6600" }}
      />
    </div>
  )
}

function MetricBrick({ label, value, sub, color }: { label: string; value: string; sub: string; color: string }) {
  return (
    <div className="bg-[#f6f6ef] rounded-xl p-3.5" style={{ borderLeft: `3px solid ${color}` }}>
      <p className="text-[10px] font-bold uppercase tracking-wider mb-0.5" style={{ color }}>{label}</p>
      <p className="text-xl font-bold text-slate-900 tabular-nums">{value}</p>
      <p className="text-[11px] text-slate-400 mt-0.5">{sub}</p>
    </div>
  )
}

export function ArchitectureCalculator({ onSummaryChange }: { onSummaryChange?: (s: ArchSummary) => void }) {
  const [dau, setDau] = useState(10_000)
  const [sessions, setSessions] = useState(3)
  const [reqPerSession, setReqPerSession] = useState(20)
  const [peakMult, setPeakMult] = useState(3)
  const [payloadKB, setPayloadKB] = useState(50)
  const [readRatio, setReadRatio] = useState(80)
  const [dailyGrowthGB, setDailyGrowthGB] = useState(5)
  const [retention, setRetention] = useState(12)
  const [sla, setSla] = useState<"99" | "99.9" | "99.99" | "99.999">("99.9")
  const [latency, setLatency] = useState(200)
  const [regions, setRegions] = useState<"single" | "multi">("single")

  const m = useMemo(() => {
    const avgRps = (dau * sessions * reqPerSession) / 86_400
    const peakRps = avgRps * peakMult
    const bwMBps = (peakRps * payloadKB) / 1_024
    const storageTB = (dailyGrowthGB * retention * 30) / 1_024
    const scale = getScale(peakRps)

    const recs: string[] = []
    if (peakRps > 100) recs.push("In-memory caching layer (Redis / Memcached)")
    if (peakRps > 500) recs.push("Database read replicas for query distribution")
    if (readRatio > 70) recs.push("Read-optimized indexes & connection pooling")
    if (bwMBps > 10) recs.push("CDN for static assets & media delivery")
    if (peakRps > 5_000) recs.push("Horizontal auto-scaling (K8s / ECS / ASG)")
    if (peakRps > 20_000) recs.push("Event-driven / microservices architecture")
    if (sla === "99.99" || sla === "99.999") recs.push("Multi-AZ active-active deployment")
    if (storageTB > 10) recs.push("Cold storage tiering (S3 Glacier / Archive)")
    if (latency < 100) recs.push("Edge computing / global CDN edge functions")
    if (regions === "multi") recs.push("Geo-replication & global load balancing")
    if (recs.length === 0) recs.push("A basic single-server setup is sufficient")

    return { avgRps, peakRps, bwMBps, storageTB, scale, recs }
  }, [dau, sessions, reqPerSession, peakMult, payloadKB, readRatio, dailyGrowthGB, retention, sla, latency, regions])

  // Notify parent when any input changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    onSummaryChange?.({
      dau, peakRps: m.peakRps, bandwidthMBps: m.bwMBps,
      annualStorageTB: m.storageTB, sla,
      scaleProfile: m.scale.label, scaleColor: m.scale.color,
      p99LatencyMs: latency, regions, recommendations: m.recs,
    })
  }, [dau, sessions, reqPerSession, peakMult, payloadKB, readRatio, dailyGrowthGB, retention, sla, latency, regions])

  const fmt = fmtNum

  return (
    <div className="max-w-2xl mx-auto space-y-5 pb-8">
      <div>
        <h2 className="text-2xl font-bold tracking-tight mb-1">Architecture Parameters</h2>
        <p className="text-sm text-slate-500">
          Define your scale requirements and get instant architecture recommendations.
        </p>
      </div>

      {/* ── Scale & Traffic ── */}
      <div className="bg-white border border-black/5 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
            <Activity className="w-3.5 h-3.5 text-blue-500" />
          </div>
          <span className="font-bold text-sm">Scale &amp; Traffic</span>
        </div>
        <SliderRow label="Daily Active Users (DAU)" display={fmt(dau)} value={dau} min={100} max={50_000_000} step={100} onChange={setDau} />
        <SliderRow label="Sessions per User / Day" display={sessions.toString()} value={sessions} min={1} max={30} step={1} onChange={setSessions} />
        <SliderRow label="Requests per Session" display={reqPerSession.toString()} value={reqPerSession} min={1} max={300} step={1} onChange={setReqPerSession} />
        <SliderRow label="Peak Traffic Multiplier" display={`${peakMult}×`} value={peakMult} min={1} max={20} step={0.5} onChange={setPeakMult} />
      </div>

      {/* ── Data & Storage ── */}
      <div className="bg-white border border-black/5 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center">
            <HardDrive className="w-3.5 h-3.5 text-purple-500" />
          </div>
          <span className="font-bold text-sm">Data &amp; Storage</span>
        </div>
        <SliderRow
          label="Avg Response Payload"
          display={payloadKB >= 1_024 ? `${(payloadKB / 1_024).toFixed(1)} MB` : `${payloadKB} KB`}
          value={payloadKB} min={1} max={5_000} step={1} onChange={setPayloadKB}
        />
        <SliderRow
          label="Read / Write Ratio (% reads)"
          display={`${readRatio}% R  /  ${100 - readRatio}% W`}
          value={readRatio} min={1} max={99} step={1} onChange={setReadRatio}
        />
        <SliderRow
          label="Daily Data Growth"
          display={dailyGrowthGB >= 1_000 ? `${(dailyGrowthGB / 1_000).toFixed(1)} TB` : `${dailyGrowthGB.toFixed(1)} GB`}
          value={dailyGrowthGB} min={0.1} max={10_000} step={0.1} onChange={setDailyGrowthGB}
        />
        <div className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-600">Data Retention Period</span>
          <div className="flex gap-1.5 flex-wrap">
            {[3, 6, 12, 24, 60, 120].map((mo) => (
              <button key={mo} onClick={() => setRetention(mo)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md border transition-colors ${
                  retention === mo
                    ? "border-[#ff6600] bg-[#ff6600]/5 text-[#ff6600]"
                    : "border-slate-200 text-slate-500 hover:border-slate-300"
                }`}
              >
                {mo < 12 ? `${mo} mo` : `${mo / 12} yr`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Reliability & Performance ── */}
      <div className="bg-white border border-black/5 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center">
            <Shield className="w-3.5 h-3.5 text-emerald-500" />
          </div>
          <span className="font-bold text-sm">Reliability &amp; Performance</span>
        </div>
        <div className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-600">Uptime SLA</span>
          <div className="grid grid-cols-4 gap-1">
            {(["99", "99.9", "99.99", "99.999"] as const).map((s) => (
              <button key={s} onClick={() => setSla(s)}
                className={`py-2 text-xs font-bold rounded-md border transition-colors ${
                  sla === s
                    ? "border-[#ff6600] bg-[#ff6600]/5 text-[#ff6600]"
                    : "border-slate-200 text-slate-500 hover:border-slate-300"
                }`}
              >
                {s}%
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-400">
            {sla === "99" && "↳ ~87.6 hrs downtime / year"}
            {sla === "99.9" && "↳ ~8.7 hrs downtime / year"}
            {sla === "99.99" && "↳ ~52 min downtime / year"}
            {sla === "99.999" && "↳ ~5.3 min / year · Five Nines"}
          </p>
        </div>
        <SliderRow label="P99 Latency Target" display={`${latency} ms`} value={latency} min={10} max={3_000} step={10} onChange={setLatency} />
        <div className="space-y-1.5">
          <span className="text-xs font-semibold text-slate-600">Geographic Coverage</span>
          <div className="grid grid-cols-2 gap-2">
            {(["single", "multi"] as const).map((r) => (
              <button key={r} onClick={() => setRegions(r)}
                className={`py-2.5 text-xs font-semibold rounded-md border transition-colors ${
                  regions === r
                    ? "border-[#ff6600] bg-[#ff6600]/5 text-[#ff6600]"
                    : "border-slate-200 text-slate-500 hover:border-slate-300"
                }`}
              >
                {r === "single" ? "🌐 Single Region" : "🌍 Multi-Region"}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Calculated Insights ── */}
      <div className="bg-white border border-black/5 rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-7 h-7 rounded-lg bg-orange-50 flex items-center justify-center">
            <Zap className="w-3.5 h-3.5 text-[#ff6600]" />
          </div>
          <span className="font-bold text-sm">Calculated Insights</span>
          <span className="ml-auto text-xs font-bold px-2.5 py-1 rounded-full text-white" style={{ background: m.scale.color }}>
            {m.scale.label}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <MetricBrick label="Avg RPS" value={fmt(m.avgRps)} sub="req / sec (baseline)" color="#3b82f6" />
          <MetricBrick label="Peak RPS" value={fmt(m.peakRps)} sub={`at ${peakMult}× multiplier`} color="#f97316" />
          <MetricBrick
            label="Peak Bandwidth"
            value={m.bwMBps >= 1_024 ? `${(m.bwMBps / 1_024).toFixed(2)} GB/s` : `${fmt(m.bwMBps)} MB/s`}
            sub="outbound traffic"
            color="#8b5cf6"
          />
          <MetricBrick
            label={`Storage (${retention < 12 ? `${retention}mo` : `${retention / 12}yr`})`}
            value={m.storageTB >= 1 ? `${m.storageTB.toFixed(1)} TB` : `${(m.storageTB * 1_024).toFixed(0)} GB`}
            sub="with retention"
            color="#22c55e"
          />
        </div>

        <div className="bg-[#f6f6ef] rounded-xl p-4 flex justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">Est. Concurrent Users</p>
            <p className="text-xl font-bold text-slate-900">{fmt(dau * 0.01)}</p>
            <p className="text-[11px] text-slate-400">~1% of DAU active simultaneously</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-0.5">Data Transfer / Day</p>
            <p className="text-xl font-bold text-slate-900">
              {m.bwMBps * 86_400 >= 1_024 * 1_024
                ? `${((m.bwMBps * 86_400) / (1_024 * 1_024)).toFixed(1)} PB`
                : m.bwMBps * 86_400 >= 1_024
                ? `${((m.bwMBps * 86_400) / 1_024).toFixed(1)} TB`
                : `${(m.bwMBps * 86_400).toFixed(0)} GB`}
            </p>
            <p className="text-[11px] text-slate-400">total outbound</p>
          </div>
        </div>

        <div>
          <p className="text-xs font-bold text-slate-700 mb-2.5">Recommendations</p>
          <div className="space-y-2">
            {m.recs.map((rec, i) => (
              <div key={i} className="flex items-start gap-2.5">
                <div className="mt-1 w-1.5 h-1.5 rounded-full bg-[#ff6600] shrink-0" />
                <span className="text-xs text-slate-600 leading-relaxed">{rec}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
