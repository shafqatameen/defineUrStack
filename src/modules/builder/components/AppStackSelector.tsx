"use client"

import { TECH_STACKS } from "@/lib/constants"
import { useBuilderStore } from "../store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { TierSelector } from "./TierSelector"

export function AppStackSelector() {
  const { 
    frontend, backend, database, auth,
    styling, stateManagement, storage, payments, testing, cicd, analytics,
    tier, compatibleOptions, setStack 
  } = useBuilderStore()

  const isDisabled = tier === 'Hobbyist';

  return (
    <div className="space-y-8">
      <TierSelector mode="app" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
      <Card className="bg-white/60 dark:bg-black/60 backdrop-blur-2xl border border-white/30 dark:border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(255,255,255,0.02)] hover:-translate-y-1 hover:shadow-[0_8px_30px_rgb(242,101,34,0.15)] transition-all duration-300 ease-out">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">App Framework<span className="text-red-500 ml-1">*</span></CardTitle>
          <CardDescription>Select your mobile application framework</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="app-frontend-select">Framework</Label>
            <Select value={frontend || ""} onValueChange={(val) => setStack('frontend', val, 'app')}>
              <SelectTrigger id="app-frontend-select">
                <SelectValue placeholder="Select app framework" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.APP_FRONTEND.map((tech) => {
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
          <CardTitle className="text-xl font-extrabold tracking-tight">Backend Services<span className="text-red-500 ml-1">*</span></CardTitle>
          <CardDescription>Select your backend API or BaaS</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="app-backend-select">Backend</Label>
            <Select value={backend || ""} onValueChange={(val) => setStack('backend', val, 'app')}>
              <SelectTrigger id="app-backend-select">
                <SelectValue placeholder="Select backend services" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.APP_BACKEND.map((tech) => {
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

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">App Database<span className="text-red-500 ml-1">*</span></CardTitle>
          <CardDescription>Select your local or cloud datastore</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="app-database-select">Database</Label>
            <Select value={database || ""} onValueChange={(val) => setStack('database', val, 'app')}>
              <SelectTrigger id="app-database-select">
                <SelectValue placeholder="Select app database" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.APP_DATABASE.map((tech) => {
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
          <CardTitle className="text-xl font-extrabold tracking-tight">Authentication</CardTitle>
          <CardDescription>Select your app identity provider</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="app-auth-select">Provider</Label>
            <Select value={auth || ""} onValueChange={(val) => setStack('auth', val, 'app')}>
              <SelectTrigger id="app-auth-select">
                <SelectValue placeholder="Select auth provider" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.APP_AUTH.map((tech) => {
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
            <Label htmlFor="app-styling-select">UI Library</Label>
            <Select value={styling || ""} onValueChange={(val) => setStack('styling', val, 'app')}>
              <SelectTrigger id="app-styling-select">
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
            <Label htmlFor="app-state-select">Library</Label>
            <Select value={stateManagement || ""} onValueChange={(val) => setStack('stateManagement', val, 'app')}>
              <SelectTrigger id="app-state-select">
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
            <Label htmlFor="app-storage-select">Provider</Label>
            <Select value={storage || ""} onValueChange={(val) => setStack('storage', val, 'app')}>
              <SelectTrigger id="app-storage-select">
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
            <Label htmlFor="app-payments-select">Gateway</Label>
            <Select value={payments || ""} onValueChange={(val) => setStack('payments', val, 'app')}>
              <SelectTrigger id="app-payments-select">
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
            <Label htmlFor="app-testing-select">Framework</Label>
            <Select value={testing || ""} onValueChange={(val) => setStack('testing', val, 'app')}>
              <SelectTrigger id="app-testing-select">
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
            <Label htmlFor="app-cicd-select">Pipeline</Label>
            <Select value={cicd || ""} onValueChange={(val) => setStack('cicd', val, 'app')}>
              <SelectTrigger id="app-cicd-select">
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

      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle className="text-xl font-extrabold tracking-tight">Analytics & Monitoring</CardTitle>
          <CardDescription>Track events and errors</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="app-analytics-select">Platform</Label>
            <Select value={analytics || ""} onValueChange={(val) => setStack('analytics', val, 'app')}>
              <SelectTrigger id="app-analytics-select">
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
