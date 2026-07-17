"use client"

import { TECH_STACKS } from "@/lib/constants"
import { useBuilderStore } from "@/modules/builder/store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
export function DeploymentSelector() {
  const { 
    hostingProvider, deliveryMethod, executionEngine,
    setStack 
  } = useBuilderStore()

  const derivedIsCustom = hostingProvider !== null && hostingProvider !== "" && 
    !TECH_STACKS.HOSTING_PROVIDERS.some(t => t.id === hostingProvider && t.id !== 'other');
  const showCustomInput = derivedIsCustom || hostingProvider === 'other';
  const selectValue = showCustomInput ? 'other' : (hostingProvider || "");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Hosting Provider<span className="text-red-500 ml-1">*</span></CardTitle>
          <CardDescription>Where will your application live?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="hosting-select">Provider</Label>
              <Select value={selectValue} onValueChange={(val) => setStack('hostingProvider', val, 'web')}>
                <SelectTrigger id="hosting-select">
                  <SelectValue placeholder="Select hosting provider" />
                </SelectTrigger>
                <SelectContent>
                  {TECH_STACKS.HOSTING_PROVIDERS.map((tech) => (
                    <SelectItem key={tech.id} value={tech.id}>
                      {tech.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            {showCustomInput && (
              <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                <Label htmlFor="custom-hosting">Custom Provider</Label>
                <Input 
                  id="custom-hosting"
                  placeholder="e.g., Azure, Railway, Render, Linode"
                  value={derivedIsCustom && hostingProvider !== 'other' ? hostingProvider : ""}
                  onChange={(e) => setStack('hostingProvider', e.target.value || 'other', 'web')}
                  className="w-full bg-transparent"
                />
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Delivery Method (CI/CD)<span className="text-red-500 ml-1">*</span></CardTitle>
          <CardDescription>How will you push code to the server?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="delivery-select">Pipeline</Label>
            <Select value={deliveryMethod || ""} onValueChange={(val) => setStack('deliveryMethod', val, 'web')}>
              <SelectTrigger id="delivery-select">
                <SelectValue placeholder="Select delivery method" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.DELIVERY_METHODS.map((tech) => (
                  <SelectItem key={tech.id} value={tech.id}>
                    {tech.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out md:col-span-2 lg:col-span-1">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Execution Engine<span className="text-red-500 ml-1">*</span></CardTitle>
          <CardDescription>How will the app run on the server?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="execution-select">Engine</Label>
            <Select value={executionEngine || ""} onValueChange={(val) => setStack('executionEngine', val, 'web')}>
              <SelectTrigger id="execution-select">
                <SelectValue placeholder="Select execution engine" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.EXECUTION_ENGINES.map((tech) => (
                  <SelectItem key={tech.id} value={tech.id}>
                    {tech.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
