'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Play, Square, RefreshCw, Terminal, Server, Database } from 'lucide-react'
import { toast } from 'sonner'

export default function ControlPanelPage() {
  const [isDeploying, setIsDeploying] = useState(false)

  const handleStartDeployment = async () => {
    setIsDeploying(true)
    try {
      // Simulate deployment start
      await new Promise(resolve => setTimeout(resolve, 2000))
      toast.success('Deployment started successfully')
    } catch (error) {
      toast.error('Failed to start deployment')
    } finally {
      setIsDeploying(false)
    }
  }

  const handleStopDeployment = async () => {
    try {
      // Simulate deployment stop
      await new Promise(resolve => setTimeout(resolve, 1000))
      toast.success('Deployment stopped')
    } catch (error) {
      toast.error('Failed to stop deployment')
    }
  }

  return (
    <div className="space-y-6 md:space-y-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Control Panel</h1>
        <p className="text-muted-foreground mt-2">Manage your deployment environment</p>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Start, stop, or refresh your deployment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button 
              onClick={handleStartDeployment} 
              disabled={isDeploying}
              className="gap-2"
            >
              <Play className="w-4 h-4" />
              {isDeploying ? 'Starting...' : 'Start Deployment'}
            </Button>
            <Button 
              variant="destructive" 
              onClick={handleStopDeployment}
              className="gap-2"
            >
              <Square className="w-4 h-4" />
              Stop Deployment
            </Button>
            <Button variant="outline" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Refresh Status
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Deployment Status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Docker Containers</CardTitle>
            <Terminal className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3 Running</div>
            <p className="text-xs text-muted-foreground mt-1">2 stopped</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Honeypots</CardTitle>
            <Database className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground mt-1">All operational</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Services</CardTitle>
            <Server className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8 Active</div>
            <p className="text-xs text-muted-foreground mt-1">Healthy</p>
          </CardContent>
        </Card>
      </div>

      {/* Environment Info */}
      <Card>
        <CardHeader>
          <CardTitle>Environment Information</CardTitle>
          <CardDescription>Current deployment configuration</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b">
              <span className="text-sm font-medium">Environment Type</span>
              <span className="text-sm text-muted-foreground">Mid SaaS</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-sm font-medium">Region</span>
              <span className="text-sm text-muted-foreground">English (US)</span>
            </div>
            <div className="flex justify-between py-2 border-b">
              <span className="text-sm font-medium">Active Users</span>
              <span className="text-sm text-muted-foreground">50</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-sm font-medium">Status</span>
              <span className="text-sm text-green-600 font-medium">Running</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
