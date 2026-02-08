'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Search, Download, RefreshCw, AlertCircle, Info, AlertTriangle, XCircle } from 'lucide-react'

const logs = [
  { id: 1, timestamp: '2026-02-08 14:23:45', service: 'web-server', level: 'info', message: 'HTTP GET /api/users - 200 OK (45ms)' },
  { id: 2, timestamp: '2026-02-08 14:23:42', service: 'api-gateway', level: 'warning', message: 'Rate limit approaching for IP 192.168.1.45' },
  { id: 3, timestamp: '2026-02-08 14:23:38', service: 'database', level: 'info', message: 'Query executed successfully: SELECT * FROM users' },
  { id: 4, timestamp: '2026-02-08 14:23:35', service: 'api-gateway', level: 'error', message: 'Connection timeout to downstream service' },
  { id: 5, timestamp: '2026-02-08 14:23:30', service: 'honeypot-ssh', level: 'critical', message: 'Multiple failed login attempts detected from 185.220.101.45' },
  { id: 6, timestamp: '2026-02-08 14:23:25', service: 'cache-server', level: 'info', message: 'Cache hit ratio: 94.5%' },
  { id: 7, timestamp: '2026-02-08 14:23:20', service: 'worker-queue', level: 'info', message: 'Job #45231 completed successfully' },
  { id: 8, timestamp: '2026-02-08 14:23:15', service: 'web-server', level: 'warning', message: 'High memory usage detected: 78%' },
  { id: 9, timestamp: '2026-02-08 14:23:10', service: 'database', level: 'error', message: 'Deadlock detected and resolved' },
  { id: 10, timestamp: '2026-02-08 14:23:05', service: 'honeypot-mysql', level: 'critical', message: 'SQL injection attempt blocked' },
  { id: 11, timestamp: '2026-02-08 14:23:00', service: 'api-gateway', level: 'info', message: 'Health check passed for all endpoints' },
  { id: 12, timestamp: '2026-02-08 14:22:55', service: 'web-server', level: 'info', message: 'New WebSocket connection established' },
]

const getLevelIcon = (level: string) => {
  switch (level) {
    case 'info':
      return <Info className="w-4 h-4 text-blue-600" />
    case 'warning':
      return <AlertTriangle className="w-4 h-4 text-yellow-600" />
    case 'error':
      return <AlertCircle className="w-4 h-4 text-orange-600" />
    case 'critical':
      return <XCircle className="w-4 h-4 text-red-600" />
    default:
      return <Info className="w-4 h-4" />
  }
}

const getLevelBadgeVariant = (level: string): "default" | "secondary" | "destructive" | "outline" => {
  switch (level) {
    case 'critical':
    case 'error':
      return 'destructive'
    case 'warning':
      return 'outline'
    default:
      return 'secondary'
  }
}

export default function LogsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedService, setSelectedService] = useState('all')
  const [selectedLevel, setSelectedLevel] = useState('all')

  const filteredLogs = logs.filter(log => {
    const matchesSearch = log.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         log.service.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesService = selectedService === 'all' || log.service === selectedService
    const matchesLevel = selectedLevel === 'all' || log.level === selectedLevel
    return matchesSearch && matchesService && matchesLevel
  })

  return (
    <div className="space-y-6 md:space-y-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Logs</h1>
        <p className="text-muted-foreground mt-2">View and search system logs across all services</p>
      </div>

      {/* Log Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Logs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">45,328</div>
            <p className="text-xs text-muted-foreground mt-1">Last 24 hours</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-blue-600">Info</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">42,156</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-yellow-600">Warnings</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2,845</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-red-600">Errors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">327</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Log Viewer</CardTitle>
          <CardDescription>Filter and search through system logs</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search logs..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                <SelectItem value="web-server">web-server</SelectItem>
                <SelectItem value="api-gateway">api-gateway</SelectItem>
                <SelectItem value="database">database</SelectItem>
                <SelectItem value="cache-server">cache-server</SelectItem>
                <SelectItem value="worker-queue">worker-queue</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedLevel} onValueChange={setSelectedLevel}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <RefreshCw className="w-4 h-4" />
              Refresh
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export
            </Button>
          </div>

          {/* Log Entries */}
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {filteredLogs.map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-3 p-3 border rounded-lg hover:bg-accent transition-colors font-mono text-sm"
              >
                {getLevelIcon(log.level)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs text-muted-foreground">{log.timestamp}</span>
                    <Badge variant="outline" className="text-xs">
                      {log.service}
                    </Badge>
                    <Badge variant={getLevelBadgeVariant(log.level)} className="text-xs">
                      {log.level}
                    </Badge>
                  </div>
                  <p className="text-sm break-words">{log.message}</p>
                </div>
              </div>
            ))}
          </div>

          {filteredLogs.length === 0 && (
            <div className="text-center py-8 text-muted-foreground">
              No logs found matching your filters
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
