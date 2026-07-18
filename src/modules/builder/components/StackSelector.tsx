"use client"

import { TECH_STACKS } from "@/lib/constants"
import { useBuilderStore } from "../store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { TierSelector } from "./TierSelector"

export function StackSelector() {
  const { 
    frontend, backend, database, orm, auth,
    styling, stateManagement, storage, payments, testing, cicd, analytics,
    tier, compatibleOptions, setStack 
  } = useBuilderStore()

  const isDisabled = tier === 'Hobbyist';

  return (
    <div className="space-y-8">
      <TierSelector mode="web" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Frontend<span className="text-red-500 ml-1">*</span></CardTitle>
          <CardDescription>Select your client-side framework</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="frontend-select">Framework</Label>
            <Select value={frontend || ""} onValueChange={(val) => setStack('frontend', val, 'web')}>
              <SelectTrigger id="frontend-select">
                <SelectValue placeholder="Select frontend framework" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.FRONTEND.map((tech) => {
                  const isCompatible = !compatibleOptions?.['frontend'] || compatibleOptions['frontend'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Backend<span className="text-red-500 ml-1">*</span></CardTitle>
          <CardDescription>Select your server-side framework</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="backend-select">Framework</Label>
            <Select value={backend || ""} onValueChange={(val) => setStack('backend', val, 'web')}>
              <SelectTrigger id="backend-select">
                <SelectValue placeholder="Select backend framework" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.BACKEND.map((tech) => {
                  const isCompatible = !compatibleOptions?.['backend'] || compatibleOptions['backend'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Database<span className="text-red-500 ml-1">*</span></CardTitle>
          <CardDescription>Select your primary datastore</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="database-select">Database</Label>
            <Select value={database || ""} onValueChange={(val) => setStack('database', val, 'web')}>
              <SelectTrigger id="database-select">
                <SelectValue placeholder="Select database" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.DATABASE.map((tech) => {
                  const isCompatible = !compatibleOptions?.['database'] || compatibleOptions['database'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">ORM / Connector<span className="text-red-500 ml-1">*</span></CardTitle>
          <CardDescription>How will you interact with the DB?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="orm-select">ORM</Label>
            <Select value={orm || ""} onValueChange={(val) => setStack('orm', val, 'web')}>
              <SelectTrigger id="orm-select">
                <SelectValue placeholder="Select ORM" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.ORM.map((tech) => {
                  const isCompatible = !compatibleOptions?.['orm'] || compatibleOptions['orm'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Authentication</CardTitle>
          <CardDescription>Select your identity provider</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="auth-select">Provider</Label>
            <Select value={auth || ""} onValueChange={(val) => setStack('auth', val, 'web')}>
              <SelectTrigger id="auth-select">
                <SelectValue placeholder="Select auth provider" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.AUTH.map((tech) => {
                  const isCompatible = !compatibleOptions?.['auth'] || compatibleOptions['auth'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Integrations & Extras */}
      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Styling & UI</CardTitle>
          <CardDescription>Select your design system</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="styling-select">UI Library</Label>
            <Select value={styling || ""} onValueChange={(val) => setStack('styling', val, 'web')}>
              <SelectTrigger id="styling-select">
                <SelectValue placeholder="Select UI library" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.STYLING.map((tech) => {
                  const isCompatible = !compatibleOptions?.['styling'] || compatibleOptions['styling'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">State Management</CardTitle>
          <CardDescription>How will you manage global state?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="state-select">Library</Label>
            <Select value={stateManagement || ""} onValueChange={(val) => setStack('stateManagement', val, 'web')}>
              <SelectTrigger id="state-select">
                <SelectValue placeholder="Select state management" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.STATE_MANAGEMENT.map((tech) => {
                  const isCompatible = !compatibleOptions?.['stateManagement'] || compatibleOptions['stateManagement'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">File Storage</CardTitle>
          <CardDescription>Where will you store media?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="storage-select">Provider</Label>
            <Select value={storage || ""} onValueChange={(val) => setStack('storage', val, 'web')}>
              <SelectTrigger id="storage-select">
                <SelectValue placeholder="Select storage provider" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.STORAGE.map((tech) => {
                  const isCompatible = !compatibleOptions?.['storage'] || compatibleOptions['storage'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Payments</CardTitle>
          <CardDescription>Select your payment gateway</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="payments-select">Gateway</Label>
            <Select value={payments || ""} onValueChange={(val) => setStack('payments', val, 'web')}>
              <SelectTrigger id="payments-select">
                <SelectValue placeholder="Select payment gateway" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.PAYMENTS.map((tech) => {
                  const isCompatible = !compatibleOptions?.['payments'] || compatibleOptions['payments'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Testing Framework</CardTitle>
          <CardDescription>How will you test your code?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="testing-select">Framework</Label>
            <Select value={testing || ""} onValueChange={(val) => setStack('testing', val, 'web')}>
              <SelectTrigger id="testing-select">
                <SelectValue placeholder="Select testing framework" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.TESTING.map((tech) => {
                  const isCompatible = !compatibleOptions?.['testing'] || compatibleOptions['testing'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">CI/CD</CardTitle>
          <CardDescription>Automate your deployments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="cicd-select">Pipeline</Label>
            <Select value={cicd || ""} onValueChange={(val) => setStack('cicd', val, 'web')}>
              <SelectTrigger id="cicd-select">
                <SelectValue placeholder="Select CI/CD pipeline" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.CICD.map((tech) => {
                  const isCompatible = !compatibleOptions?.['cicd'] || compatibleOptions['cicd'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Analytics & Monitoring</CardTitle>
          <CardDescription>Track events and errors</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="analytics-select">Platform</Label>
            <Select value={analytics || ""} onValueChange={(val) => setStack('analytics', val, 'web')}>
              <SelectTrigger id="analytics-select">
                <SelectValue placeholder="Select analytics platform" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.ANALYTICS.map((tech) => {
                  const isCompatible = !compatibleOptions?.['analytics'] || compatibleOptions['analytics'].includes(tech.id);
                  const isHobbyistLocked = tier === 'Hobbyist' && !tech.isFree;
                  const isDisabled = isHobbyistLocked || !isCompatible;
                  return (
                    <SelectItem 
                      key={tech.id} 
                      value={tech.id} 
                      disabled={isDisabled}
                      className={`${isDisabled ? 'opacity-50 text-gray-400 bg-gray-50/10' : ''} ${!isCompatible ? 'text-red-500' : ''}`}
                    >
                      {tech.name}
                      {!isCompatible && ' (Incompatible)'}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  )
}
