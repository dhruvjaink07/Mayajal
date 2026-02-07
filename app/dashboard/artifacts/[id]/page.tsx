'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { fetchArtifactDetail, Artifact } from '@/api/mock'
import { ArrowLeft, RotateCcw, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

export default function ArtifactDetailPage() {
  const params = useParams()
  const router = useRouter()
  const [artifact, setArtifact] = useState<Artifact | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)
  const [selectedFileIndex, setSelectedFileIndex] = useState(0)

  const id = params.id as string

  useEffect(() => {
    const loadArtifact = async () => {
      try {
        setIsLoading(true)
        const data = await fetchArtifactDetail(id)
        if (data) {
          setArtifact(data)
        } else {
          toast.error('Artifact not found')
          router.push('/dashboard/artifacts')
        }
      } finally {
        setIsLoading(false)
      }
    }

    loadArtifact()
  }, [id, router])

  const handleRegenerate = () => {
    toast.promise(
      new Promise(resolve => setTimeout(resolve, 1500)),
      {
        loading: 'Regenerating artifact...',
        success: 'Artifact regenerated successfully',
        error: 'Failed to regenerate artifact',
      }
    )
  }

  const handleDelete = () => {
    toast.promise(
      new Promise(resolve => setTimeout(resolve, 1000)),
      {
        loading: 'Deleting artifact...',
        success: 'Artifact deleted',
        error: 'Failed to delete artifact',
      }
    )
    setShowDeleteDialog(false)
    setTimeout(() => router.push('/dashboard/artifacts'), 1500)
  }

  if (isLoading) {
    return <div className="text-center py-12 text-mutedForeground">Loading artifact...</div>
  }

  if (!artifact) {
    return <div className="text-center py-12 text-mutedForeground">Artifact not found</div>
  }

  // Derive files: prefer metadata.files (if present), otherwise use single content
  const files: { name: string; content: string; extension?: string }[] =
    (artifact.metadata?.files as any) && Array.isArray(artifact.metadata?.files)
      ? (artifact.metadata!.files as any)
      : artifact.content
      ? [
          {
            name: `${artifact.title}.${artifact.fileExtension}`,
            content: artifact.content || '',
            extension: artifact.fileExtension,
          },
        ]
      : []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="gap-2 -ml-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">{artifact.title}</h1>
          <div className="flex flex-wrap gap-3 mt-4">
            <Badge variant="outline">{artifact.persona}</Badge>
            <Badge variant="outline">{artifact.category}</Badge>
            <Badge variant="outline">.{artifact.fileExtension}</Badge>
            <span className="text-sm text-mutedForeground">
              Created {new Date(artifact.createdAt).toLocaleString()}
            </span>
          </div>
        </div>

        <div className="flex gap-2">

          // Future Scope: Add regenerate and delete functionality
          {/* <Button variant="outline" size="sm" onClick={handleRegenerate} className="gap-2 bg-transparent">
            <RotateCcw className="w-4 h-4" />
            Regenerate
          </Button> */}
          {/* <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm" className="gap-2">
                <Trash2 className="w-4 h-4" />
                Delete
              </Button>
            </AlertDialogTrigger> */}
            {/* <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete Artifact</AlertDialogTitle>
                <AlertDialogDescription>
                  Are you sure you want to delete this artifact? This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <div className="flex gap-3 justify-end">
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                  Delete
                </AlertDialogAction>
              </div>
            </AlertDialogContent>
          </AlertDialog> */}
        </div>
      </div>

      {/* Content Tabs */}
      <Card>
        <CardContent className="pt-6">
          <Tabs defaultValue="content" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="content">Raw Content</TabsTrigger>
              {/* <TabsTrigger value="metadata">JSON Metadata</TabsTrigger> */}
              <TabsTrigger value="context">Generation Context</TabsTrigger>
            </TabsList>

            <TabsContent value="content" className="space-y-4 mt-4">
              {files.length > 1 ? (
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <aside className="md:col-span-1 bg-muted p-2 rounded border border-border max-h-96 overflow-auto">
                    <ul className="space-y-2">
                      {files.map((f, idx) => (
                        <li key={f.name}>
                          <button
                            type="button"
                            onClick={() => setSelectedFileIndex(idx)}
                            className={`w-full text-left px-3 py-2 rounded flex items-center justify-between ${
                              idx === selectedFileIndex
                                ? 'bg-accent text-accent-foreground'
                                : 'hover:bg-muted/50'
                            }`}
                          >
                            <span className="truncate">{f.name}</span>
                            <Badge variant="outline">{f.extension ? `.${f.extension}` : ''}</Badge>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </aside>
                  <div className="md:col-span-3 bg-muted p-6 rounded-lg border border-border overflow-auto max-h-96">
                    <pre className="text-sm font-mono text-foreground whitespace-pre-wrap break-words">
                      {files[selectedFileIndex]?.content}
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="bg-muted p-6 rounded-lg border border-border overflow-auto max-h-96">
                  <pre className="text-sm font-mono text-foreground whitespace-pre-wrap break-words">
                    {artifact.content}
                  </pre>
                </div>
              )}
            </TabsContent>

            <TabsContent value="metadata" className="space-y-4 mt-4">
              <div className="bg-muted p-6 rounded-lg border border-border overflow-auto max-h-96">
                <pre className="text-sm font-mono text-foreground">
                  {JSON.stringify(artifact.metadata, null, 2)}
                </pre>
              </div>
            </TabsContent>

            <TabsContent value="context" className="space-y-4 mt-4">
              <div className="bg-muted p-6 rounded-lg border border-border overflow-auto max-h-96">
                <pre className="text-sm font-mono text-foreground">
                  {JSON.stringify(artifact.context, null, 2)}
                </pre>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}
