"use client"

import { useBuilderStore } from "@/modules/builder/store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function ScalingConfig() {
  const { totalUsers, concurrentUsers, dataPerSec, setArchParam } = useBuilderStore()

  return (
    <div className="grid grid-cols-1 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Architecture & Scaling</CardTitle>
          <CardDescription>
            Define the load parameters for your application. The AI will use these to recommend specific server sizes and caching strategies.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="total-users">Total Registered Users</Label>
              <Badge variant="secondary">{(totalUsers || 1500).toLocaleString()}</Badge>
            </div>
            <Slider
              id="total-users"
              min={100}
              max={1000000}
              step={100}
              value={[totalUsers || 1500]}
              onValueChange={(val) => setArchParam('totalUsers', val[0])}
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="concurrent-users">Peak Concurrent Users (Active at once)</Label>
              <Badge variant="secondary">{(concurrentUsers || 300).toLocaleString()}</Badge>
            </div>
            <Slider
              id="concurrent-users"
              min={10}
              max={100000}
              step={10}
              value={[concurrentUsers || 300]}
              onValueChange={(val) => setArchParam('concurrentUsers', val[0])}
            />
          </div>

          <div className="space-y-4">
            <Label htmlFor="data-per-sec">Data Processed Per Second</Label>
            <Input 
              id="data-per-sec"
              placeholder="e.g. 50mb, 1gb, 10k rows" 
              value={dataPerSec}
              onChange={(e) => setArchParam('dataPerSec', e.target.value)}
            />
            <p className="text-sm text-muted-foreground">
              Describe the data throughput (e.g., "50mb/s image uploads", "1000 db writes/sec")
            </p>
          </div>

        </CardContent>
      </Card>
    </div>
  )
}
