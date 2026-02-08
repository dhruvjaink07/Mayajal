'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Activity, Cpu, HardDrive, Network, AlertCircle, TrendingUp } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'

const systemMetrics = [
  { name: 'web-server', cpu: 45, memory: 62, disk: 38, network: 23, status: 'healthy' },
  { name: 'api-gateway', cpu: 78, memory: 84, disk: 45, network: 67, status: 'warning' },
  { name: 'database', cpu: 52, memory: 71, disk: 89, network: 34, status: 'warning' },
  { name: 'cache-server', cpu: 23, memory: 35, disk: 12, network: 45, status: 'healthy' },
  { name: 'worker-queue', cpu: 67, memory: 58, disk: 25, network: 89, status: 'healthy' },
]

export default function MonitoringPage() {
  return (
    <div className="space-y-6 md:space-y-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Monitoring</h1>
        <p className="text-muted-foreground mt-2">Real-time system performance and health metrics</p>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Avg CPU Usage</CardTitle>
            <Cpu className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">53%</div>
            <Progress value={53} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Memory Usage</CardTitle>
            <HardDrive className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">62%</div>
            <Progress value={62} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Network I/O</CardTitle>
            <Network className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">51.6 MB/s</div>
            <p className="text-xs text-muted-foreground mt-1">↑ 32.4 ↓ 19.2</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">System Health</CardTitle>
            <Activity className="w-4 h-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Good</div>
            <p className="text-xs text-muted-foreground mt-1">All systems operational</p>
          </CardContent>
        </Card>
      </div>

      {/* Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Active Alerts</CardTitle>
          <CardDescription>Current warnings and notifications</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 border rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm">High CPU Usage - api-gateway</p>
                  <Badge variant="outline" className="text-yellow-600 border-yellow-600">Warning</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">CPU usage has exceeded 75% for the last 10 minutes</p>
                <p className="text-xs text-muted-foreground mt-1">2 minutes ago</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 border rounded-lg bg-yellow-50 dark:bg-yellow-950/20">
              <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-sm">Disk Space - database</p>
                  <Badge variant="outline" className="text-yellow-600 border-yellow-600">Warning</Badge>
                </div>
                <p className="text-sm text-muted-foreground mt-1">Disk usage at 89%. Consider expanding storage</p>
                <p className="text-xs text-muted-foreground mt-1">15 minutes ago</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Service Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Service Metrics</CardTitle>
          <CardDescription>Resource usage by service</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {systemMetrics.map((service) => (
              <div key={service.name} className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-medium">{service.name}</span>
                    <Badge variant={service.status === 'healthy' ? 'default' : 'secondary'}>
                      {service.status}
                    </Badge>
                  </div>
                  <TrendingUp className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">CPU</span>
                      <span className="font-medium">{service.cpu}%</span>
                    </div>
                    <Progress value={service.cpu} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Memory</span>
                      <span className="font-medium">{service.memory}%</span>
                    </div>
                    <Progress value={service.memory} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Disk</span>
                      <span className="font-medium">{service.disk}%</span>
                    </div>
                    <Progress value={service.disk} />
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-muted-foreground">Network</span>
                      <span className="font-medium">{service.network}%</span>
                    </div>
                    <Progress value={service.network} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
