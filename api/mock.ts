export interface Job {
  id: string
  worldPreset: 'Startup' | 'Mid SaaS' | 'Custom'
  artifactCount: number
  model: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  createdAt: string
}

export interface Artifact {
  id: string
  persona: string
  category: string
  title: string
  fileExtension: string
  createdAt: string
  content?: string
  metadata?: Record<string, any>
  context?: Record<string, any>
}

export interface GenerateRequest {
  worldPreset: string
  employees: number
  repos: number
  services: number
  artifactMix: Record<string, number>
  sloppiness: number
  securityMaturity: number
  documentationQuality: number
  model: string
}

// Mock data
const mockJobs: Job[] = [
  {
    id: 'job-001',
    worldPreset: 'Startup',
    artifactCount: 42,
    model: 'claude-3-opus',
    status: 'completed',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'job-002',
    worldPreset: 'Mid SaaS',
    artifactCount: 156,
    model: 'gpt-4',
    status: 'running',
    createdAt: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    id: 'job-003',
    worldPreset: 'Custom',
    artifactCount: 89,
    model: 'claude-3-sonnet',
    status: 'pending',
    createdAt: new Date(Date.now() - 600000).toISOString(),
  },
]

const mockArtifacts: Artifact[] = [
  {
    id: 'art-001',
    persona: 'Backend Engineer',
    category: 'Code',
    title: 'FastAPI Application Setup',
    fileExtension: 'py',
    createdAt: new Date(Date.now() - 7200000).toISOString(),
  },
  {
    id: 'art-002',
    persona: 'DevOps Engineer',
    category: 'Infrastructure',
    title: 'Kubernetes Deployment Config',
    fileExtension: 'yaml',
    createdAt: new Date(Date.now() - 5400000).toISOString(),
  },
  {
    id: 'art-003',
    persona: 'Frontend Engineer',
    category: 'Code',
    title: 'React Component Library',
    fileExtension: 'tsx',
    createdAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: 'art-004',
    persona: 'Security Engineer',
    category: 'Documentation',
    title: 'Security Best Practices Guide',
    fileExtension: 'md',
    createdAt: new Date(Date.now() - 1800000).toISOString(),
  },
  {
    id: 'art-005',
    persona: 'Product Manager',
    category: 'Documentation',
    title: 'PRD: New Feature Launch',
    fileExtension: 'md',
    createdAt: new Date(Date.now() - 900000).toISOString(),
  },
]

// API functions
export async function fetchJobs(): Promise<Job[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500))
  return mockJobs
}

export async function fetchArtifacts(): Promise<Artifact[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500))
  return mockArtifacts
}

export async function fetchArtifactDetail(id: string): Promise<Artifact | null> {
  await new Promise(resolve => setTimeout(resolve, 300))
  const artifact = mockArtifacts.find(a => a.id === id)
  if (artifact) {
    return {
      ...artifact,
      content: `# ${artifact.title}\n\nThis is the raw content of the artifact.\n\nGenerated for persona: ${artifact.persona}`,
      metadata: {
        generatedAt: artifact.createdAt,
        model: 'claude-3-opus',
        temperature: 0.7,
        maxTokens: 2000,
      },
      context: {
        worldPreset: 'Mid SaaS',
        employees: 50,
        repos: 12,
        services: 8,
      },
    }
  }
  return null
}

export async function generateArtifacts(req: GenerateRequest): Promise<{ jobId: string }> {
  await new Promise(resolve => setTimeout(resolve, 800))
  const jobId = `job-${Date.now()}`
  const newJob: Job = {
    id: jobId,
    worldPreset: req.worldPreset as 'Startup' | 'Mid SaaS' | 'Custom',
    artifactCount: Math.floor(Math.random() * 150) + 20,
    model: req.model,
    status: 'pending',
    createdAt: new Date().toISOString(),
  }
  mockJobs.unshift(newJob)
  return { jobId }
}
