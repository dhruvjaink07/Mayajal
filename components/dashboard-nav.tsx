'use client'

import React from "react"

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { Moon, Sun, Menu, X, Home, Zap, BarChart3, Settings } from 'lucide-react'

const navItems = [
  { label: 'Home', href: '/dashboard', icon: Home },
  { label: 'Generate', href: '/dashboard/generate', icon: Zap },
  { label: 'Queue', href: '/dashboard/queue', icon: BarChart3 },
  { label: 'Artifacts', href: '/dashboard/artifacts', icon: Settings },
]

export function DashboardNav({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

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
        <nav className="flex-1 p-4 space-y-1">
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
            navItems.map(item => {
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
            })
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
