'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { fetchJobs, Job } from '@/api/mock'

const statusBadgeVariant: Record<Job['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
  pending: 'outline',
  running: 'default',
  completed: 'default',
  failed: 'destructive',
}

const statusColors: Record<Job['status'], string> = {
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-100',
  running: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
  failed: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-100',
}

export default function QueuePage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setIsLoading(true)
        const data = await fetchJobs()
        setJobs(data)
      } finally {
        setIsLoading(false)
      }
    }

    loadJobs()

    // Poll jobs every 3 seconds
    const interval = setInterval(loadJobs, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Generation Queue</h1>
        <p className="text-muted-foreground mt-2">Monitor and manage active generation jobs</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Jobs</CardTitle>
          <CardDescription>Real-time job status updates (polling every 3s)</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && jobs.length === 0 ? (
            <div className="text-center py-8 text-mutedForeground">Loading jobs...</div>
          ) : jobs.length === 0 ? (
            <div className="text-center py-8 text-mutedForeground">No jobs found</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job ID</TableHead>
                    <TableHead>World Preset</TableHead>
                    <TableHead>Artifact Count</TableHead>
                    <TableHead>Model</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Created At</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobs.map(job => (
                    <TableRow key={job.id}>
                      <TableCell className="font-mono text-sm">{job.id}</TableCell>
                      <TableCell>{job.worldPreset}</TableCell>
                      <TableCell className="text-center">{job.artifactCount}</TableCell>
                      <TableCell className="text-sm">{job.model}</TableCell>
                      <TableCell>
                        <Badge className={statusColors[job.status]} variant="outline">
                          {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm">
                        {new Date(job.createdAt).toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
