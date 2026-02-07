'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { toast } from 'sonner'
import { generateArtifacts } from '@/api/mock'

const ROLES = [
  "Backend Engineer",
  "Frontend Developer",
  "DevOps Engineer",
  "ML Engineer",
  "Data Engineer",
  "Full Stack Developer",
  "Security Engineer",
  "Cloud Architect",
  "SRE",
  "Database Administrator",
]

const COMPANIES = [
  "TechCorp",
  "CloudDynamics",
  "DataFlow Systems",
  "VentureAI",
  "SecureNet",
  "InnovateTech",
  "QuantumLeap",
  "NeuralWorks",
]

const FIRST_NAMES = [
  "Alice", "Bob", "Charlie", "Diana", "Eve", "Frank",
  "Grace", "Henry", "Isabel", "Jack", "Karen", "Leo"
]

const LAST_NAMES = [
  "Johnson", "Smith", "Williams", "Brown", "Jones",
  "Garcia", "Miller", "Davis", "Rodriguez", "Martinez"
]

const QUIRKS = [
  "Coffee addict",
  "Night owl",
  "Open source enthusiast",
  "Tech blogger",
  "Podcast listener",
  "Terminal lover",
  "Documentation focused",
]

const formSchema = z.object({
  worldPreset: z.enum(['Startup', 'Mid SaaS', 'Custom']),
  // Artifact selection
  artifactRole: z.string(),
  customRole: z.string().optional().nullable(),
  company: z.string(),
  customCompany: z.string().optional().nullable(),
  // Behavioral style -> person details and quirk
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  quirk: z.string().optional().nullable(),
  // Artifact categories
  categories: z.object({
    code: z.boolean(),
    documentation: z.boolean(),
    infrastructure: z.boolean(),
  }),
})

export default function GeneratePage() {
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      worldPreset: 'Mid SaaS',
      artifactRole: ROLES[0],
      customRole: '',
      company: COMPANIES[0],
      customCompany: '',
      firstName: FIRST_NAMES[0],
      lastName: LAST_NAMES[0],
      quirk: QUIRKS[0],
      categories: {
        code: true,
        documentation: true,
        infrastructure: false,
      },
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    try {
      // Build a payload that includes the relevant selection info.
      const payload = {
        worldPreset: values.worldPreset,
        // To avoid TypeScript mismatch with mock.GenerateRequest, cast as any.
        persona: {
          role: values.artifactRole === 'Other' ? values.customRole : values.artifactRole,
          company: values.company === 'Other' ? values.customCompany : values.company,
          firstName: values.firstName,
          lastName: values.lastName,
          quirk: values.quirk === '__none' ? null : values.quirk,
          categories: values.categories,
        },
        // keep legacy fields with sensible defaults so mock API stays happy
        employees: 50,
        repos: 12,
        services: 8,
        artifactMix: {
          code: values.categories.code ? 60 : 0,
          documentation: values.categories.documentation ? 30 : 0,
          infrastructure: values.categories.infrastructure ? 10 : 0,
          tests: 0,
        },
        sloppiness: 30,
        securityMaturity: 70,
        documentationQuality: 60,
        model: 'gpt-4',
      } as any

      const result = await generateArtifacts(payload)
      toast.success(`Job ${result.jobId} created successfully`)
      form.reset()
    } catch (error) {
      toast.error('Failed to generate artifacts')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6 md:space-y-8 max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">Generate Artifacts</h1>
        <p className="text-muted-foreground mt-2">Configure your synthetic artifact generation</p>
      </div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          {/* World Preset */}
          <Card>
            <CardHeader>
              <CardTitle>World Configuration</CardTitle>
              <CardDescription>Select your environment preset</CardDescription>
            </CardHeader>
            <CardContent>
              <FormField
                control={form.control}
                name="worldPreset"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>World Preset</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Startup">Startup</SelectItem>
                        <SelectItem value="Mid SaaS">Mid SaaS</SelectItem>
                        <SelectItem value="Custom">Custom</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormDescription>Pre-configured environment templates</FormDescription>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Population Controls (commented out for future use) */}
          {/*
          <Card>
            <CardHeader>
              <CardTitle>Population Controls</CardTitle>
              <CardDescription>Define the scale of your synthetic world</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              ... (removed temporarily)
            </CardContent>
          </Card>
          */}

          {/* Artifact Mix -> Role & Company selection */}
          <Card>
            <CardHeader>
              <CardTitle>Artifact Role & Company</CardTitle>
              <CardDescription>Choose persona role and company (or add custom)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="artifactRole"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Role</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {ROLES.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    {form.watch('artifactRole') === 'Other' && (
                      <div className="mt-3">
                        <Input placeholder="Custom role" {...form.register('customRole')} />
                      </div>
                    )}
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {COMPANIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                    {form.watch('company') === 'Other' && (
                      <div className="mt-3">
                        <Input placeholder="Custom company" {...form.register('customCompany')} />
                      </div>
                    )}
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Behavioral Style -> Person name suggestions + quirk */}
          <Card>
            <CardHeader>
              <CardTitle>Behavioral Style</CardTitle>
              <CardDescription>Person details and quirks</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input list="first-names" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <datalist id="first-names">
                  {FIRST_NAMES.map(n => <option key={n} value={n} />)}
                </datalist>

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input list="last-names" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <datalist id="last-names">
                  {LAST_NAMES.map(n => <option key={n} value={n} />)}
                </datalist>
              </div>

              <FormField
                control={form.control}
                name="quirk"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Quirk</FormLabel>
                    <FormControl>
                      <Select value={field.value ?? ''} onValueChange={field.onChange}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                            {QUIRKS.map(q => <SelectItem key={q} value={q}>{q}</SelectItem>)}
                          </SelectContent>
                      </Select>
                    </FormControl>
                  </FormItem>
                )}
              />
            </CardContent>
          </Card>

          {/* Artifact categories */}
          <Card>
            <CardHeader>
              <CardTitle>Artifact Categories</CardTitle>
              <CardDescription>Select which categories to generate</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <FormField
                  control={form.control}
                  name="categories.code"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-2">
                      <FormLabel className="flex-1">Code</FormLabel>
                      <FormControl>
                        <Checkbox className="ml-2" checked={field.value} onCheckedChange={val => field.onChange(!!val)} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="categories.documentation"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-2">
                      <FormLabel className="flex-1">Documentation</FormLabel>
                      <FormControl>
                        <Checkbox className="ml-2" checked={field.value} onCheckedChange={val => field.onChange(!!val)} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="categories.infrastructure"
                  render={({ field }) => (
                    <FormItem className="flex items-center gap-2">
                      <FormLabel className="flex-1">Infrastructure</FormLabel>
                      <FormControl>
                        <Checkbox className="ml-2" checked={field.value} onCheckedChange={val => field.onChange(!!val)} />
                      </FormControl>
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button type="submit" size="lg" disabled={isLoading} className="w-full">
            {isLoading ? 'Generating...' : 'Generate Artifacts'}
          </Button>
        </form>
      </Form>
    </div>
  )
}
