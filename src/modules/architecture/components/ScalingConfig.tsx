"use client"

import { useBuilderStore } from "@/modules/builder/store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ScalingConfig() {
  const { totalUsers, concurrentUsers, dataVolume, dataUnit, setArchParam } = useBuilderStore()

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
              <Input 
                id="total-users-input"
                type="number"
                min="0"
                value={totalUsers || ""}
                onChange={(e) => setArchParam('totalUsers', Number(e.target.value))}
                className="w-28 h-8 text-right font-medium"
              />
            </div>
            <Slider
              id="total-users"
              min={100}
              max={1000000}
              step={100}
              value={totalUsers ? [totalUsers] : [1500]}
              onValueChange={(val) => setArchParam('totalUsers', Array.isArray(val) ? val[0] : val)}
            />
          </div>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="concurrent-users">Peak Concurrent Users (Active at once)</Label>
              <Input 
                id="concurrent-users-input"
                type="number"
                min="0"
                value={concurrentUsers || ""}
                onChange={(e) => setArchParam('concurrentUsers', Number(e.target.value))}
                className="w-28 h-8 text-right font-medium"
              />
            </div>
            <Slider
              id="concurrent-users"
              min={10}
              max={100000}
              step={10}
              value={concurrentUsers ? [concurrentUsers] : [300]}
              onValueChange={(val) => setArchParam('concurrentUsers', Array.isArray(val) ? val[0] : val)}
            />
          </div>

          <div className="space-y-4">
            <Label htmlFor="data-volume">Data Processed Per Second</Label>
            <div className="flex gap-2">
              <Input 
                id="data-volume"
                type="number"
                min="0"
                placeholder="e.g. 50" 
                value={dataVolume || ""}
                onChange={(e) => setArchParam('dataVolume', Number(e.target.value))}
                className="flex-1"
              />
              <Select value={dataUnit || "MB/s"} onValueChange={(val) => setArchParam('dataUnit', val)}>
                <SelectTrigger className="w-[120px]">
                  <SelectValue placeholder="Unit" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="KB/s">KB/s</SelectItem>
                  <SelectItem value="MB/s">MB/s</SelectItem>
                  <SelectItem value="GB/s">GB/s</SelectItem>
                  <SelectItem value="Rows/s">Rows/s</SelectItem>
                  <SelectItem value="Reqs/s">Reqs/s</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <p className="text-sm text-muted-foreground">
              Describe the data throughput (e.g., "50 MB/s image uploads", "1000 Rows/s db writes")
            </p>
          </div>

        </CardContent>
      </Card>
    </div>
  )
}
