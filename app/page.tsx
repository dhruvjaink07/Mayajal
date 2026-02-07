import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-bold">A</span>
            </div>
            <span className="text-xl font-semibold">Artifact Generator</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#features" className="text-muted-foreground hover:text-foreground transition">Features</Link>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/dashboard">
              <Button>Launch Dashboard</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="text-center space-y-8">
          <div className="inline-block px-4 py-2 bg-muted rounded-full border border-border">
            <p className="text-sm text-muted-foreground">Generate realistic synthetic data at scale</p>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-balance">
            Create authentic synthetic artifacts instantly
          </h1>
          
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground text-balance">
            Empower your development pipeline with realistic synthetic code, documentation, and infrastructure artifacts. Configure once, generate infinitely.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/dashboard">
              <Button size="lg" className="gap-2">
                Start Generating
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 py-12 border-t border-b border-border">
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">10x</div>
            <p className="text-muted-foreground">Faster development cycles</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">100%</div>
            <p className="text-muted-foreground">Customizable output</p>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold mb-2">Real-time</div>
            <p className="text-muted-foreground">Generation and monitoring</p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Features</h2>
          <p className="text-muted-foreground text-lg">Everything you need to generate authentic artifacts</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: 'Smart Configuration',
              description: 'Configure world presets, population parameters, and behavioral styles with intuitive controls.'
            },
            {
              title: 'Job Queue Management',
              description: 'Monitor generation jobs in real-time with detailed status tracking and history.'
            },
            {
              title: 'Artifact Library',
              description: 'Browse, filter, and manage all generated artifacts with searchable metadata.'
            },
            {
              title: 'Multiple Models',
              description: 'Choose from GPT-4, Claude, and other leading AI models for generation.'
            },
            {
              title: 'Custom Mix Control',
              description: 'Adjust the ratio of code, documentation, infrastructure, and tests.'
            },
            {
              title: 'Dark Mode Support',
              description: 'Comfortable development experience with full dark mode support.'
            },
          ].map((feature, index) => (
            <div key={index} className="p-6 border border-border rounded-lg hover:border-primary transition">
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-border">
        <div className="bg-muted rounded-lg p-8 md:p-16 text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold">Ready to get started?</h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Join developers and teams who are accelerating their development with synthetic artifacts.
          </p>
          <Link href="/dashboard">
            <Button size="lg">Launch Dashboard</Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">A</span>
              </div>
              <span className="font-semibold">Artifact Generator</span>
            </div>
            <p className="text-muted-foreground text-sm">
              Copyright 2024. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
