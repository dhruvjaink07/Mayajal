'use client'

import React from "react"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Moon, Sun, Menu, X, Home, Zap, BarChart3, Settings, ChevronDown, ChevronRight, Play, FolderOpen, Database, Activity, FileText, Clock, Users } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '/dashboard', icon: Home },
]

const personaItems = [
  { label: 'Generate', href: '/dashboard/generate', icon: Zap },
  { label: 'Artifacts', href: '/dashboard/artifacts', icon: BarChart3 },
]

const deploymentItems = [
  { label: 'Control Panel', href: '/dashboard/deployment/control', icon: Play },
  { label: 'Docker Containers', href: '/dashboard/deployment/containers', icon: FolderOpen },
  { label: 'Honeypots', href: '/dashboard/deployment/honeypots', icon: Database },
  { label: 'Monitoring', href: '/dashboard/deployment/monitoring', icon: Activity },
  { label: 'Logs', href: '/dashboard/deployment/logs', icon: FileText },
]

export function DashboardNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [personaOpen, setPersonaOpen] = useState(false)
  const [deploymentOpen, setDeploymentOpen] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Auto-expand sections if current path matches
    if (pathname.startsWith('/dashboard/generate') || pathname.startsWith('/dashboard/artifacts')) {
      setPersonaOpen(true)
    }
    if (pathname.startsWith('/dashboard/deployment')) {
      setDeploymentOpen(true)
    }
  }, [pathname])

  const handleThemeToggle = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <div className="flex h-screen bg-background text-foreground flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden border-b border-border bg-background px-4 py-3 flex justify-between items-center">
        <h1 className="text-lg font-semibold text-foreground">SAG Dashboard</h1>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="bg-transparent"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Sidebar */}
      <aside className={`${
        sidebarOpen ? 'block' : 'hidden'
      } md:block w-full md:w-64 border-b md:border-b-0 md:border-r border-border bg-sidebar-background flex flex-col`}>
        {/* Logo - Desktop Only */}
        <div className="hidden md:flex items-center gap-3 p-6 border-b border-border">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-sm font-bold text-primary-foreground">MJ</span>
          </div>
          <div>
            <h1 className="text-sm font-semibold text-sidebar-foreground">Mayajal</h1>
            {/* <p className="text-xs text-muted-foreground">Artifact Generator</p> */}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {!mounted ? (
            navItems.map(item => (
              <Link key={item.href} href={item.href}>
                <Button
                  variant="ghost"
                  className="w-full justify-start gap-3 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent"
                  disabled
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Button>
              </Link>
            ))
          ) : (
            <>
              {/* Main Navigation Items */}
              {navItems.map(item => {
                const Icon = item.icon
                const isActive = pathname === item.href
                return (
                  <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}>
                    <Button
                      variant={isActive ? 'default' : 'ghost'}
                      className={`w-full justify-start gap-3 text-sm font-medium transition-colors ${
                        isActive 
                          ? 'bg-primary text-primary-foreground' 
                          : 'text-sidebar-foreground hover:bg-sidebar-accent'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {item.label}
                    </Button>
                  </Link>
                )
              })}

              {/* Divider */}
              <div className="my-4 border-t border-border" />
              {/* Persona Section */}
              <div className="space-y-1">
                <Button
                  variant="ghost"
                  onClick={() => setPersonaOpen(!personaOpen)}
                  className="w-full justify-between gap-3 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <div className="flex items-center gap-3">
                    <Users className="w-4 h-4" />
                    <span>Persona</span>
                  </div>
                  {personaOpen ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </Button>
                
                {personaOpen && (
                  <div className="ml-3 pl-3 border-l-2 border-border space-y-1">
                    {personaItems.map(item => {
                      const Icon = item.icon
                      const isActive = pathname === item.href
                      return (
                        <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}>
                          <Button
                            variant={isActive ? 'default' : 'ghost'}
                            size="sm"
                            className={`w-full justify-start gap-3 text-xs font-normal transition-colors ${
                              isActive 
                                ? 'bg-primary text-primary-foreground' 
                                : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            {item.label}
                          </Button>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>

              {/* Divider */}
              <div className="my-4 border-t border-border" />
              {/* Deployment Section */}
              <div className="space-y-1">
                <Button
                  variant="ghost"
                  onClick={() => setDeploymentOpen(!deploymentOpen)}
                  className="w-full justify-between gap-3 text-sm font-medium text-sidebar-foreground hover:bg-sidebar-accent"
                >
                  <div className="flex items-center gap-3">
                    <Play className="w-4 h-4" />
                    <span>Deployment</span>
                  </div>
                  {deploymentOpen ? (
                    <ChevronDown className="w-4 h-4" />
                  ) : (
                    <ChevronRight className="w-4 h-4" />
                  )}
                </Button>
                
                {deploymentOpen && (
                  <div className="ml-3 pl-3 border-l-2 border-border space-y-1">
                    {deploymentItems.map(item => {
                      const Icon = item.icon
                      const isActive = pathname === item.href
                      return (
                        <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}>
                          <Button
                            variant={isActive ? 'default' : 'ghost'}
                            size="sm"
                            className={`w-full justify-start gap-3 text-xs font-normal transition-colors ${
                              isActive 
                                ? 'bg-primary text-primary-foreground' 
                                : 'text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground'
                            }`}
                          >
                            <Icon className="w-3.5 h-3.5" />
                            {item.label}
                          </Button>
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            </>
          )}
        </nav>

        {/* Theme Toggle */}
        <div className="p-4 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={handleThemeToggle}
            className="w-full justify-center gap-2 border-border text-sidebar-foreground hover:bg-sidebar-accent bg-transparent"
          >
            {mounted ? (
              theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4" />
                  <span className="hidden sm:inline text-xs">Light</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span className="hidden sm:inline text-xs">Dark</span>
                </>
              )
            ) : (
              <>
                <Moon className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Desktop Header */}
        <header className="hidden md:block border-b border-border bg-background px-8 py-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold capitalize text-foreground">
              {mounted && (pathname.split('/').pop() || 'Dashboard')}
            </h2>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  )
}
