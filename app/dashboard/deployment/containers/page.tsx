'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Play, Square, Trash2, Terminal } from 'lucide-react'

const containers = [
  { id: 'cont-001', name: 'web-server', image: 'nginx:latest', status: 'running', uptime: '2d 5h', ports: '80:80, 443:443' },
  { id: 'cont-002', name: 'api-gateway', image: 'node:18-alpine', status: 'running', uptime: '1d 12h', ports: '3000:3000' },
  { id: 'cont-003', name: 'database', image: 'postgres:15', status: 'running', uptime: '3d 8h', ports: '5432:5432' },
  { id: 'cont-004', name: 'cache-server', image: 'redis:alpine', status: 'stopped', uptime: '-', ports: '6379:6379' },
  { id: 'cont-005', name: 'worker-queue', image: 'rabbitmq:3-management', status: 'stopped', uptime: '-', ports: '5672:5672' },
]

export default function ContainersPage() {
  return (
    <div className="space-y-6 md:space-y-8 max-w-7xl mx-auto">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Docker Containers</h1>
          <p className="text-muted-foreground mt-2">Manage and monitor your containerized services</p>
        </div>
        <Button className="gap-2">
          <Play className="w-4 h-4" />
          Start All
        </Button>
      </div>

      {/* Container Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Containers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Running</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">3</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Stopped</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-500">2</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Images</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
          </CardContent>
        </Card>
      </div>

      {/* Containers Table */}
      <Card>
        <CardHeader>
          <CardTitle>Container List</CardTitle>
          <CardDescription>All containers in this environment</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Container ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Image</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Uptime</TableHead>
                <TableHead>Ports</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {containers.map((container) => (
                <TableRow key={container.id}>
                  <TableCell className="font-mono text-xs">{container.id}</TableCell>
                  <TableCell className="font-medium">{container.name}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{container.image}</TableCell>
                  <TableCell>
                    <Badge variant={container.status === 'running' ? 'default' : 'secondary'}>
                      {container.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm">{container.uptime}</TableCell>
                  <TableCell className="font-mono text-xs">{container.ports}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      {container.status === 'stopped' ? (
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Play className="w-4 h-4" />
                        </Button>
                      ) : (
                        <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                          <Square className="w-4 h-4" />
                        </Button>
                      )}
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <Terminal className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
