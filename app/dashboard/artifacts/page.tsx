'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { fetchArtifacts, Artifact } from '@/api/mock'
import { ChevronRight } from 'lucide-react'

const categoryColors: Record<string, string> = {
  Code: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100',
  Infrastructure: 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-100',
  Documentation: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100',
  Tests: 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-100',
}

export default function ArtifactsPage() {
  const [artifacts, setArtifacts] = useState<Artifact[]>([])
  const [filteredArtifacts, setFilteredArtifacts] = useState<Artifact[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const loadArtifacts = async () => {
      try {
        setIsLoading(true)
        const data = await fetchArtifacts()
        setArtifacts(data)
        setFilteredArtifacts(data)
      } finally {
        setIsLoading(false)
      }
    }

    loadArtifacts()
  }, [])

  useEffect(() => {
    const query = searchQuery.toLowerCase()
    const filtered = artifacts.filter(
      artifact =>
        artifact.title.toLowerCase().includes(query) ||
        artifact.persona.toLowerCase().includes(query) ||
        artifact.category.toLowerCase().includes(query)
    )
    setFilteredArtifacts(filtered)
  }, [searchQuery, artifacts])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Artifacts</h1>
        <p className="text-muted-foreground mt-2">Browse and manage all generated artifacts</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Filter & Search</CardTitle>
        </CardHeader>
        <CardContent>
          <Input
            placeholder="Search by title, persona, or category..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="max-w-md"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>All Artifacts</CardTitle>
          <CardDescription>
            {filteredArtifacts.length} of {artifacts.length} artifacts
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-mutedForeground">Loading artifacts...</div>
          ) : filteredArtifacts.length === 0 ? (
            <div className="text-center py-8 text-mutedForeground">No artifacts found</div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Persona</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Title</TableHead>
                    <TableHead>File Type</TableHead>
                    <TableHead>Created At</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredArtifacts.map(artifact => (
                    <TableRow key={artifact.id}>
                      <TableCell className="font-mono text-sm">{artifact.id}</TableCell>
                      <TableCell className="text-sm">{artifact.persona}</TableCell>
                      <TableCell>
                        <Badge
                          className={categoryColors[artifact.category] || 'bg-gray-100 text-gray-800'}
                          variant="outline"
                        >
                          {artifact.category}
                        </Badge>
                      </TableCell>
                      <TableCell className="font-medium">{artifact.title}</TableCell>
                      <TableCell className="font-mono text-sm">.{artifact.fileExtension}</TableCell>
                      <TableCell className="text-sm">
                        {new Date(artifact.createdAt).toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Link href={`/dashboard/artifacts/${artifact.id}`}>
                          <Button variant="ghost" size="sm" className="gap-1">
                            View
                            <ChevronRight className="w-4 h-4" />
                          </Button>
                        </Link>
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
