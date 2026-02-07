'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'

export default function DashboardHome() {
  const stats = [
    {
      title: 'Total Generated',
      value: '2,847',
      change: '+12.5%',
      trend: 'up',
      description: 'Artifacts generated this month',
    },
      // {
      //   title: 'Active Queue',
      //   value: '23',
      //   change: '-5%',
      //   trend: 'down',
      //   description: 'Jobs currently processing',
      // },
    {
      title: 'Avg Generation Time',
      value: '1.2s',
      change: '+0.3s',
      trend: 'down',
      description: 'Average generation time',
    },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Overview</h1>
          <p className="text-muted-foreground mt-2">Welcome back! Here is your dashboard summary.</p>
        </div>
        <Link href="/dashboard/generate">
          <Button className="gap-2">
            <span>Quick Generate</span>
            <ArrowUpRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>

      {/* Stat Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="border-border bg-card p-6 hover:border-accent/50 transition-colors">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-sm font-medium text-muted-foreground">{stat.title}</h3>
                {stat.trend === 'up' ? (
                  <div className="flex items-center gap-1 text-green-500 text-xs font-medium">
                    <TrendingUp className="w-3 h-3" />
                    {stat.change}
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-red-500 text-xs font-medium">
                    <TrendingDown className="w-3 h-3" />
                    {stat.change}
                  </div>
                )}
              </div>
              
              <div className="space-y-1">
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-border bg-card p-6">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Recent Generations</h2>
              <p className="text-xs text-muted-foreground mt-1">Your latest generated artifacts</p>
            </div>
            
            <div className="space-y-3">
              {[
                { id: 'gen-001', type: 'Code', preset: 'Startup', time: '2 mins ago' },
                { id: 'gen-002', type: 'Documentation', preset: 'Mid SaaS', time: '15 mins ago' },
                { id: 'gen-003', type: 'Infrastructure', preset: 'Custom', time: '1 hour ago' },
              ].map((item) => (
                <div key={item.id} className="flex items-center justify-between py-3 border-b border-border last:border-b-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.id}</p>
                    <p className="text-xs text-muted-foreground">{item.type} - {item.preset}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
              ))}
            </div>
            
            <Link href="/dashboard/artifacts">
              <Button variant="outline" className="w-full mt-4 text-sm bg-transparent">
                View All Artifacts
              </Button>
            </Link>
          </div>
        </Card>

        <Card className="border-border bg-card p-6">
          <div className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-foreground">Queue Status</h2>
              <p className="text-xs text-muted-foreground mt-1">Current processing jobs</p>
            </div>
            
            <div className="space-y-3">
              <div className="p-3 bg-accent/10 rounded-lg border border-accent/20">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">Processing</span>
                  <span className="text-sm font-bold text-accent">8</span>
                </div>
              </div>
              <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">Queued</span>
                  <span className="text-sm font-bold text-amber-500">15</span>
                </div>
              </div>
              <div className="p-3 bg-green-500/10 rounded-lg border border-green-500/20">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium">Completed Today</span>
                  <span className="text-sm font-bold text-green-500">142</span>
                </div>
              </div>
            </div>
            
            <Link href="/dashboard/queue">
              <Button variant="outline" className="w-full mt-4 text-sm bg-transparent">
                View Queue
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
