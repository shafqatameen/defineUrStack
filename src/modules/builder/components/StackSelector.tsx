"use client"

import { TECH_STACKS } from "@/lib/constants"
import { useBuilderStore } from "../store"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"

export function StackSelector() {
  const { frontend, backend, database, orm, setStack } = useBuilderStore()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Frontend</CardTitle>
          <CardDescription>Select your client-side framework</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="frontend-select">Framework</Label>
            <Select value={frontend || ""} onValueChange={(val) => setStack('frontend', val)}>
              <SelectTrigger id="frontend-select">
                <SelectValue placeholder="Select frontend framework" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.FRONTEND.map((tech) => (
                  <SelectItem key={tech.id} value={tech.id}>{tech.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Backend</CardTitle>
          <CardDescription>Select your server-side framework</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="backend-select">Framework</Label>
            <Select value={backend || ""} onValueChange={(val) => setStack('backend', val)}>
              <SelectTrigger id="backend-select">
                <SelectValue placeholder="Select backend framework" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.BACKEND.map((tech) => (
                  <SelectItem key={tech.id} value={tech.id}>{tech.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Database</CardTitle>
          <CardDescription>Select your primary datastore</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="database-select">Database</Label>
            <Select value={database || ""} onValueChange={(val) => setStack('database', val)}>
              <SelectTrigger id="database-select">
                <SelectValue placeholder="Select database" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.DATABASE.map((tech) => (
                  <SelectItem key={tech.id} value={tech.id}>{tech.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ORM / Connector</CardTitle>
          <CardDescription>How will you interact with the DB?</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <Label htmlFor="orm-select">ORM</Label>
            <Select value={orm || ""} onValueChange={(val) => setStack('orm', val)}>
              <SelectTrigger id="orm-select">
                <SelectValue placeholder="Select ORM" />
              </SelectTrigger>
              <SelectContent>
                {TECH_STACKS.ORM.map((tech) => (
                  <SelectItem key={tech.id} value={tech.id}>{tech.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
