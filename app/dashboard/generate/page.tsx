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
import { Slider } from '@/components/ui/slider'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'
import { generateArtifacts } from '@/api/mock'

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

const DEPARTMENTS = [
  "Engineering",
  "Product",
  "Design",
  "Marketing",
  "Sales",
  "Customer Support",
  "HR",
  "Finance",
  "Operations",
  "Legal",
]

const LANGUAGES_REGIONS = [
  "English (US)",
  "English (UK)",
  "English (Australia)",
  "English (Canada)",
  "Hindi (India - North)",
  "Hindi (India - Delhi NCR)",
  "Tamil (India - South)",
  "Telugu (India - South)",
  "Kannada (India - Bangalore)",
  "Malayalam (India - Kerala)",
  "Marathi (India - Maharashtra)",
  "Bengali (India - West Bengal)",
  "Gujarati (India - Gujarat)",
  "Punjabi (India - Punjab)",
  "English (India - Bangalore)",
  "English (India - Hyderabad)",
  "English (India - Mumbai)",
  "Spanish (Spain)",
  "Spanish (Mexico)",
  "Spanish (Latin America)",
  "French (France)",
  "French (Canada)",
  "German (Germany)",
  "German (Austria)",
  "Japanese (Japan)",
  "Chinese (Mandarin)",
  "Chinese (Cantonese)",
  "Korean (South Korea)",
  "Portuguese (Brazil)",
  "Portuguese (Portugal)",
  "Italian (Italy)",
  "Dutch (Netherlands)",
  "Russian (Russia)",
  "Arabic (UAE)",
  "Arabic (Saudi Arabia)",
  "Swedish (Sweden)",
  "Norwegian (Norway)",
  "Danish (Denmark)",
  "Finnish (Finland)",
  "Polish (Poland)",
  "Turkish (Turkey)",
  "Vietnamese (Vietnam)",
  "Thai (Thailand)",
  "Indonesian (Indonesia)",
  "Malay (Malaysia)",
  "Tagalog (Philippines)",
]

const formSchema = z.object({
  worldPreset: z.enum(['Startup', 'Mid SaaS', 'Custom']),
  // Company information
  numberOfUsers: z.number().min(1),
  nativeLanguageRegion: z.string().min(1),
  departments: z.array(z.string()).min(1, "Select at least one department"),
  sampleDocs: z.string().optional(),
  documentFiles: z.any().optional(),
  company: z.string(),
  customCompany: z.string().optional().nullable(),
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
      numberOfUsers: 50,
      nativeLanguageRegion: LANGUAGES_REGIONS[0],
      departments: ['Engineering'],
      sampleDocs: '',
      documentFiles: null,
      company: COMPANIES[0],
      customCompany: '',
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
        numberOfUsers: values.numberOfUsers,
        nativeLanguageRegion: values.nativeLanguageRegion,
        departments: values.departments,
        sampleDocs: values.sampleDocs,
        employees: 50,
        repos: 12,
        services: 8,
        artifactMix: {
          code: values.categories.code ? 60 : 0,
          documentation: values.categories.documentation ? 30 : 0,
          infrastructure: values.categories.infrastructure ? 10 : 0,
          tests: 0,
        },
        persona: {
          role: 'Developer',
          company: values.company === 'Other' ? values.customCompany : values.company,
          firstName: 'John',
          lastName: 'Doe',
          quirk: null,
          categories: values.categories,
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

          {/* Company Information */}
          <Card>
            <CardHeader>
              <CardTitle>Company Information</CardTitle>
              <CardDescription>Basic company and regional information</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <FormField
                control={form.control}
                name="company"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Company Name</FormLabel>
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

              <FormField
                control={form.control}
                name="numberOfUsers"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex items-center justify-between mb-3">
                      <FormLabel className="text-sm font-medium">No. Of Users</FormLabel>
                      <span className="text-sm font-semibold text-primary">{field.value}</span>
                    </div>
                    <FormControl>
                      <Slider
                        min={1}
                        max={100}
                        step={1}
                        value={[field.value]}
                        onValueChange={(vals) => field.onChange(vals[0])}
                        className="w-full"
                      />
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="nativeLanguageRegion"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Native Language Or Region the Company is residing in</FormLabel>
                    <Select value={field.value} onValueChange={field.onChange}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {LANGUAGES_REGIONS.map(lang => (
                          <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="departments"
                render={() => (
                  <FormItem>
                    <FormLabel>Multi Checkbox Button for Departments</FormLabel>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                      {DEPARTMENTS.map((dept) => (
                        <FormField
                          key={dept}
                          control={form.control}
                          name="departments"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={dept}
                                className="flex flex-row items-center space-x-2 space-y-0"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(dept)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...field.value, dept])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== dept
                                            )
                                          )
                                    }}
                                  />
                                </FormControl>
                                <FormLabel className="text-sm font-normal cursor-pointer">
                                  {dept}
                                </FormLabel>
                              </FormItem>
                            )
                          }}
                        />
                      ))}
                    </div>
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
            <CardContent className="space-y-6">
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

              <div className="space-y-4">
                <FormField
                  control={form.control}
                  name="documentFiles"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Document Templates</FormLabel>
                      <FormControl>
                        <Input 
                          type="file"
                          accept=".pdf,.docx,.doc"
                          multiple
                          onChange={(e) => field.onChange(e.target.files)}
                          className="cursor-pointer"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="sampleDocs"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea 
                          placeholder="Or describe your company's document style, formatting, headers, signatures..."
                          className="min-h-[100px]"
                          {...field}
                        />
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
