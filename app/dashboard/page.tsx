'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ChevronDown, ChevronUp, Clock, AlertTriangle, Shield, Activity, Zap, Download, Upload, Target, AlertCircle, RefreshCw } from 'lucide-react'

interface TimelineEvent {
  id: string
  time: string
  date: string
  type: 'malop_start' | 'infection' | 'resource_affected' | 'malicious_process' | 'outgoing_communication'
  label: string
  severity: 'high' | 'medium' | 'low'
}

interface Suspicion {
  id: string
  title: string
  description: string
  technique: string
  severity: 'critical' | 'high' | 'medium' | 'low'
}

export default function DashboardHome() {
  const [expandedSuspicion, setExpandedSuspicion] = useState<string | null>(null)

  const timelineEvents: TimelineEvent[] = [
    { id: '1', time: '07:36', date: 'Mar 12, 2020', type: 'malop_start', label: 'First execution on first machine', severity: 'high' },
    { id: '2', time: '07:37', date: 'Mar 12, 2020', type: 'resource_affected', label: 'Resource affected', severity: 'medium' },
    { id: '3', time: '07:37', date: 'Mar 12, 2020', type: 'infection', label: 'Infection', severity: 'high' },
    { id: '4', time: '07:39', date: 'Mar 12, 2020', type: 'infection', label: 'Infection', severity: 'high' },
    { id: '5', time: '07:44', date: 'Mar 12, 2020', type: 'outgoing_communication', label: 'Outgoing communication', severity: 'medium' },
    { id: '6', time: '07:52', date: 'Mar 12, 2020', type: 'malicious_process', label: 'Malicious process', severity: 'high' },
    { id: '7', time: '14:15', date: 'Mar 12, 2020', type: 'resource_affected', label: 'Resource affected', severity: 'medium' },
    { id: '8', time: '14:36', date: 'Mar 12, 2020', type: 'infection', label: 'Infection', severity: 'high' },
    { id: '9', time: '17:40', date: 'Mar 12, 2020', type: 'resource_affected', label: 'Resource affected', severity: 'medium' },
  ]

  const suspicions: Suspicion[] = [
    {
      id: 's1',
      title: 'T1055 - Process Injection : Process memory contains shellcode',
      description: 'Process attempted to execute malicious file (ATT&CK: Execution)',
      technique: 'ATT&CK: Execution',
      severity: 'critical'
    },
    {
      id: 's2',
      title: 'Process attempted to execute malicious file',
      description: 'MSBuild was executed by an MS Office application (ATT&CK: Defense Evasion, Execution - Trusted Developer Utilities)',
      technique: 'ATT&CK: Defense Evasion, Execution',
      severity: 'high'
    },
    {
      id: 's3',
      title: 'MSBuild was executed by an MS Office application',
      description: 'Defense Evasion, Execution through Trusted Developer Utilities',
      technique: 'ATT&CK: Defense Evasion, Execution - Trusted Developer Utilities',
      severity: 'high'
    },
    {
      id: 's4',
      title: 'T1129 - Execution through Module Load : Blacklisted executable loaded in memory',
      description: 'This process injected shellcode into the victim process',
      technique: 'ATT&CK: Execution',
      severity: 'critical'
    },
    {
      id: 's5',
      title: 'This process injected shellcode into the victim process',
      description: 'Process attempted to inject code into another process',
      technique: 'ATT&CK: Defense Evasion, Privilege Escalation',
      severity: 'high'
    }
  ]

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'malop_start': return <Target className="w-5 h-5" />
      case 'infection': return <AlertCircle className="w-5 h-5" />
      case 'resource_affected': return <Download className="w-5 h-5" />
      case 'malicious_process': return <Zap className="w-5 h-5" />
      case 'outgoing_communication': return <Upload className="w-5 h-5" />
      default: return <Activity className="w-5 h-5" />
    }
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500'
      case 'high': return 'bg-orange-500'
      case 'medium': return 'bg-amber-500'
      case 'low': return 'bg-yellow-500'
      default: return 'bg-gray-500'
    }
  }

  return (
    <div className="space-y-6">
      {/* Stats Section */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-border bg-card p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium text-muted-foreground">Honeypots Deployed</h3>
            <div className="p-2 bg-primary/10 rounded-lg">
              <Activity className="h-4 w-4 text-primary" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold text-foreground">47</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <span className="font-mono text-[10px]">docker: a3f2b9c1</span>
            </p>
          </div>
        </Card>

        <Card className="border-border bg-card p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between space-y-0 pb-2">
            <h3 className="text-sm font-medium text-muted-foreground">Attackers Stalled</h3>
            <div className="p-2 bg-red-500/10 rounded-lg">
              <Shield className="h-4 w-4 text-red-500" />
            </div>
          </div>
          <div className="space-y-1">
            <div className="text-3xl font-bold text-foreground">1,284</div>
            <p className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span className="text-amber-500 font-semibold">~4.2 hours</span> avg stall time
            </p>
          </div>
        </Card>
      </div>

      {/* Possible Attacker Motive/Intent */}
      <Card className="border-border bg-card p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3 pb-2 border-b border-border">
            <div className="p-2 rounded-lg bg-purple-500/10">
              <Target className="w-5 h-5 text-purple-500" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Possible Attacker Motive/Intent</h2>
            <Badge variant="secondary" className="ml-auto shadow-sm">Analysis</Badge>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/20 border border-border hover:border-purple-500/50 transition-all">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-500/20 text-purple-500 font-bold text-xs mt-0.5">1</div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground mb-1">Data Exfiltration</h3>
                <p className="text-xs text-muted-foreground">Attempting to steal sensitive information, customer data, or intellectual property for financial gain or competitive advantage.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/20 border border-border hover:border-purple-500/50 transition-all">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-500/20 text-purple-500 font-bold text-xs mt-0.5">2</div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground mb-1">Ransomware Deployment</h3>
                <p className="text-xs text-muted-foreground">Encrypting systems and data to extort payment from the organization in exchange for decryption keys.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/20 border border-border hover:border-purple-500/50 transition-all">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-500/20 text-purple-500 font-bold text-xs mt-0.5">3</div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground mb-1">Establishing Persistence</h3>
                <p className="text-xs text-muted-foreground">Creating backdoors and maintaining long-term access to the network for future malicious activities or espionage.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/20 border border-border hover:border-purple-500/50 transition-all">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-500/20 text-purple-500 font-bold text-xs mt-0.5">4</div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground mb-1">Resource Hijacking</h3>
                <p className="text-xs text-muted-foreground">Utilizing compromised systems for cryptocurrency mining, botnet operations, or distributed computing without authorization.</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-lg bg-muted/20 border border-border hover:border-purple-500/50 transition-all">
              <div className="flex items-center justify-center w-6 h-6 rounded-full bg-purple-500/20 text-purple-500 font-bold text-xs mt-0.5">5</div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-foreground mb-1">Disruption & Sabotage</h3>
                <p className="text-xs text-muted-foreground">Causing operational disruption, destroying data, or damaging reputation through DDoS attacks or data breaches.</p>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* MITRE Attack Timeline */}
      <Card className="border-border bg-card p-6">
        <div className="space-y-6">
          <div className="flex items-center gap-3 pb-2 border-b border-border">
            <div className="p-2 rounded-lg bg-primary/10">
              <Clock className="w-5 h-5 text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Attack Timeline</h2>
            <Badge variant="secondary" className="ml-auto shadow-sm">{timelineEvents.length} Events</Badge>
          </div>

          {/* Timeline Container */}
          <div className="relative">
            {/* Horizontal Timeline Line Graph */}
            <div className="overflow-x-auto pb-4">
              <div className="relative py-12 px-4" style={{ minWidth: '1200px' }}>
                {/* Main Timeline Baseline */}
                <div className="absolute top-[180px] left-4 right-4 h-0.5 bg-border" />
                
                {/* SVG Pulse Line with Spikes and micro-variations */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ minWidth: '1200px' }}>
                  <defs>
                    <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="rgb(249, 115, 22)" stopOpacity="0.8" />
                      <stop offset="30%" stopColor="rgb(239, 68, 68)" stopOpacity="1" />
                      <stop offset="70%" stopColor="rgb(239, 68, 68)" stopOpacity="1" />
                      <stop offset="100%" stopColor="rgb(249, 115, 22)" stopOpacity="0.8" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  {/* Pulse line with dynamic spikes at event positions based on severity */}
                  <path
                    d={(() => {
                      const baseline = 180
                      const containerWidth = 1200
                      const containerPadding = 16
                      const startX = containerPadding + 48
                      const endX = containerWidth - containerPadding - 48
                      const totalEvents = timelineEvents.length
                      const spacing = (endX - startX) / (totalEvents - 1)
                      
                      let path = `M ${startX} ${baseline}`
                      
                      timelineEvents.forEach((event, index) => {
                        const eventX = startX + (spacing * index)
                        const nextX = index < totalEvents - 1 ? startX + (spacing * (index + 1)) : endX
                        
                        // Determine spike height based on severity
                        let spikeHeight = 15
                        if (event.severity === 'high') spikeHeight = 55
                        else if (event.severity === 'medium') spikeHeight = 32
                        
                        const peakY = baseline - spikeHeight
                        
                        // Add micro-variations before spike
                        const preSpike = eventX - 15
                        path += ` L ${preSpike} ${baseline} l 3 -2 l 2 2 l 3 -1`
                        
                        // Sharp spike at event position
                        path += ` L ${eventX - 5} ${baseline - 3}`
                        path += ` L ${eventX} ${peakY}`
                        path += ` L ${eventX + 5} ${baseline - 3}`
                        
                        // Add micro-variations after spike
                        if (index < totalEvents - 1) {
                          const midPoint = (eventX + nextX) / 2
                          path += ` Q ${eventX + 20} ${baseline + 2} ${midPoint - 20} ${baseline}`
                          path += ` l 4 -2 l 2 3 l 2 -3 l 4 2`
                          path += ` Q ${midPoint + 20} ${baseline - 2} ${nextX - 20} ${baseline}`
                        } else {
                          // Extend to the end
                          path += ` L ${eventX + 10} ${baseline - 2}`
                          path += ` l 3 -1 l 2 2 l 2 -2 l 3 1`
                          path += ` L ${endX} ${baseline}`
                        }
                      })
                      
                      return path
                    })()}
                    fill="none"
                    stroke="url(#pulseGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#glow)"
                    className="drop-shadow-xl"
                  />
                  {/* Shadow underneath for depth */}
                  <path
                    d={(() => {
                      const baseline = 180
                      const containerWidth = 1200
                      const containerPadding = 16
                      const startX = containerPadding + 48
                      const endX = containerWidth - containerPadding - 48
                      const totalEvents = timelineEvents.length
                      const spacing = (endX - startX) / (totalEvents - 1)
                      
                      let path = `M ${startX} ${baseline}`
                      
                      timelineEvents.forEach((event, index) => {
                        const eventX = startX + (spacing * index)
                        const nextX = index < totalEvents - 1 ? startX + (spacing * (index + 1)) : endX
                        
                        let spikeHeight = 15
                        if (event.severity === 'high') spikeHeight = 55
                        else if (event.severity === 'medium') spikeHeight = 32
                        
                        const peakY = baseline - spikeHeight
                        
                        const preSpike = eventX - 15
                        path += ` L ${preSpike} ${baseline} l 3 -2 l 2 2 l 3 -1`
                        
                        path += ` L ${eventX - 5} ${baseline - 3}`
                        path += ` L ${eventX} ${peakY}`
                        path += ` L ${eventX + 5} ${baseline - 3}`
                        
                        if (index < totalEvents - 1) {
                          const midPoint = (eventX + nextX) / 2
                          path += ` Q ${eventX + 20} ${baseline + 2} ${midPoint - 20} ${baseline}`
                          path += ` l 4 -2 l 2 3 l 2 -3 l 4 2`
                          path += ` Q ${midPoint + 20} ${baseline - 2} ${nextX - 20} ${baseline}`
                        } else {
                          path += ` L ${eventX + 10} ${baseline - 2}`
                          path += ` l 3 -1 l 2 2 l 2 -2 l 3 1`
                          path += ` L ${endX} ${baseline}`
                        }
                      })
                      
                      return path
                    })()}
                    fill="none"
                    stroke="rgb(239, 68, 68)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    opacity="0.1"
                  />
                </svg>
                
                {/* Timeline Events */}
                <div className="relative" style={{ height: '280px' }}>
                  {timelineEvents.map((event, index) => {
                    const isHighSeverity = event.type === 'infection' || event.type === 'malicious_process'
                    const isMediumSeverity = event.type === 'malop_start'
                    
                    // Calculate position to match spike positions
                    const containerWidth = 1200
                    const containerPadding = 16
                    const startX = containerPadding + 48
                    const endX = containerWidth - containerPadding - 48
                    const totalEvents = timelineEvents.length
                    const spacing = (endX - startX) / (totalEvents - 1)
                    const eventX = startX + (spacing * index)
                    
                    return (
                      <div key={event.id} className="absolute flex flex-col items-center" style={{ left: `${eventX}px`, transform: 'translateX(-50%)', height: '100%' }}>
                          {/* Event Label at top */}
                          {event.label && (
                            <div className="absolute top-0 text-center max-w-[110px] px-2 z-20">
                              <div className="text-[10px] text-muted-foreground leading-tight font-medium bg-background/90 rounded px-1.5 py-0.5 border border-border/50 shadow-sm">
                                {event.label}
                              </div>
                            </div>
                          )}
                          
                          {/* Vertical line connecting label to pulse */}
                          <div className="absolute top-8 w-px bg-border/30" style={{ height: '172px' }} />
                          
                          {/* Event Node positioned at baseline */}
                          <div className="absolute z-10" style={{ top: '180px' }}>
                            {isHighSeverity && (
                              <div className="absolute inset-0 w-12 h-12 rounded-full bg-red-500 opacity-30 animate-ping" />
                            )}
                            <div className={`relative w-12 h-12 rounded-full flex items-center justify-center shadow-xl border-4 border-background transition-all hover:scale-110 cursor-pointer ${
                              isHighSeverity
                                ? 'bg-gradient-to-br from-red-500 to-red-600 hover:shadow-red-500/50 hover:shadow-2xl' 
                                : isMediumSeverity
                                ? 'bg-gradient-to-br from-orange-500 to-orange-600 hover:shadow-orange-500/50 hover:shadow-2xl'
                                : 'bg-gradient-to-br from-gray-400 to-gray-500 hover:shadow-gray-400/50 hover:shadow-xl'
                            }`}>
                              <span className="text-white">{getEventIcon(event.type)}</span>
                            </div>
                          </div>
                          
                          {/* Time Below Node */}
                          <div className="absolute bottom-0 text-center">
                            <div className="text-xs font-semibold text-foreground whitespace-nowrap">{event.time}</div>
                            <div className="text-[10px] text-muted-foreground">{event.date.split(',')[0]}</div>
                          </div>

                          {/* Time Gap Indicator */}
                          {index === 5 && (
                            <div className="absolute left-full top-[120px] ml-4 flex items-center gap-2 text-[10px] text-amber-500 whitespace-nowrap bg-amber-500/10 px-2 py-1 rounded border border-amber-500/30 backdrop-blur-sm">
                              <Clock className="w-3 h-3" />
                              <span className="font-semibold">6 hours</span>
                            </div>
                          )}
                          {index === 7 && (
                            <div className="absolute left-full top-[120px] ml-4 flex items-center gap-2 text-[10px] text-amber-500 whitespace-nowrap bg-amber-500/10 px-2 py-1 rounded border border-amber-500/30 backdrop-blur-sm">
                              <Clock className="w-3 h-3" />
                              <span className="font-semibold">3 hours</span>
                            </div>
                          )}
                        </div>
                      )
                    })}
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-6 pt-4 border-t border-border">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-br from-red-500 to-red-600 shadow-md" />
              <span className="text-xs text-muted-foreground font-medium">Critical Event</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 shadow-md" />
              <span className="text-xs text-muted-foreground font-medium">Malop Start</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-gradient-to-br from-gray-400 to-gray-500 shadow-md" />
              <span className="text-xs text-muted-foreground font-medium">Resource Event</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-12 h-0.5 bg-gradient-to-r from-orange-500 to-red-500" />
              <span className="text-xs text-muted-foreground font-medium">Attack Timeline</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Suspicions Log */}
      <Card className="border-border bg-card p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3 pb-2 border-b border-border">
            <div className="p-2 rounded-lg bg-red-500/10">
              <AlertTriangle className="w-5 h-5 text-red-500" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Suspicions</h2>
            <Badge variant="destructive" className="ml-auto shadow-md">{suspicions.length} Alerts</Badge>
          </div>

          {/* Suspicions List */}
          <div className="space-y-2">
            {suspicions.map((suspicion) => (
              <div
                key={suspicion.id}
                className="border border-border rounded-lg overflow-hidden hover:border-primary/50 transition-all hover:shadow-md"
              >
                {/* Suspicion Header */}
                <button
                  onClick={() => setExpandedSuspicion(expandedSuspicion === suspicion.id ? null : suspicion.id)}
                  className="w-full flex items-center justify-between p-4 bg-card hover:bg-accent/10 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 text-left">
                    <div className={`w-3 h-3 rounded-full ${getSeverityColor(suspicion.severity)} shadow-md animate-pulse`} />
                    <span className="text-sm font-medium text-foreground">{suspicion.title}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px] font-semibold">
                      {suspicion.severity.toUpperCase()}
                    </Badge>
                    {expandedSuspicion === suspicion.id ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </button>

                {/* Suspicion Details (Expanded) */}
                {expandedSuspicion === suspicion.id && (
                  <div className="px-4 pb-4 pt-2 bg-muted/20 border-t border-border space-y-3">
                    <div className="flex items-start gap-2">
                      <Shield className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-1 font-medium">Description</p>
                        <p className="text-sm text-foreground">{suspicion.description}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Target className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-1 font-medium">Technique</p>
                        <Badge variant="outline" className="text-xs">{suspicion.technique}</Badge>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-xs text-muted-foreground mb-1 font-medium">Severity Level</p>
                        <Badge className={`text-xs ${getSeverityColor(suspicion.severity)} text-white shadow-md`}>
                          {suspicion.severity.toUpperCase()}
                        </Badge>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Top Attacks Seen Section */}
      <Card className="border-border bg-card p-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3 pb-2 border-b border-border">
            <div className="p-2 rounded-lg bg-orange-500/10">
              <Target className="w-5 h-5 text-orange-500" />
            </div>
            <h2 className="text-xl font-semibold text-foreground">Top Attacks Seen</h2>
            <Badge variant="secondary" className="ml-auto shadow-sm">Top 5</Badge>
          </div>

          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-5">
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30 border border-border hover:border-primary/50 transition-all">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-red-500/10 text-red-500 font-bold text-sm">1</div>
              <span className="text-sm font-medium text-foreground">SQL Injection</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30 border border-border hover:border-primary/50 transition-all">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-orange-500/10 text-orange-500 font-bold text-sm">2</div>
              <span className="text-sm font-medium text-foreground">XSS Attacks</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30 border border-border hover:border-primary/50 transition-all">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-amber-500/10 text-amber-500 font-bold text-sm">3</div>
              <span className="text-sm font-medium text-foreground">Brute Force</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30 border border-border hover:border-primary/50 transition-all">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-yellow-500/10 text-yellow-500 font-bold text-sm">4</div>
              <span className="text-sm font-medium text-foreground">DDoS Attempts</span>
            </div>
            <div className="flex items-center gap-3 p-4 rounded-lg bg-muted/30 border border-border hover:border-primary/50 transition-all">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-green-500/10 text-green-500 font-bold text-sm">5</div>
              <span className="text-sm font-medium text-foreground">Malware Injection</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
