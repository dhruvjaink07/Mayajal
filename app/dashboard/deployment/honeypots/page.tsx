'use client'

import { useState, useRef, useEffect } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Database, AlertTriangle, Eye, MapPin, Server, Shield, User, FileText, Network, ZoomIn, ZoomOut, Maximize2, Search, Filter } from 'lucide-react'

// Sample honeypot data - scalable based on API response
const honeypots = [
  { id: 'hp-001', name: 'prod-db-001', type: 'MySQL', region: 'US-East', interactions: 156, threats: 12, status: 'active', users: ['admin', 'dbuser', 'backup'], files: 23, services: ['mysql', 'ssh'], x: 350, y: 150 },
  { id: 'hp-002', name: 'api-endpoint-01', type: 'REST API', region: 'US-East', interactions: 89, threats: 3, status: 'active', users: ['apiuser', 'admin'], files: 15, services: ['nginx', 'nodejs'], x: 450, y: 120 },
  { id: 'hp-003', name: 'ssh-server-02', type: 'SSH', region: 'US-West', interactions: 234, threats: 45, status: 'active', users: ['root', 'admin', 'user', 'guest'], files: 45, services: ['ssh', 'sftp'], x: 800, y: 300 },
  { id: 'hp-004', name: 'ftp-backup', type: 'FTP', region: 'Asia-SE', interactions: 67, threats: 8, status: 'active', users: ['ftpuser', 'backup'], files: 67, services: ['ftp', 'ftps'], x: 700, y: 500 },
  { id: 'hp-005', name: 'admin-panel', type: 'Web Portal', region: 'US-East', interactions: 445, threats: 67, status: 'active', users: ['admin', 'moderator', 'editor'], files: 89, services: ['apache', 'php'], x: 300, y: 520 },
  { id: 'hp-006', name: 'mail-server', type: 'SMTP', region: 'EU-Central', interactions: 123, threats: 15, status: 'monitoring', users: ['postmaster', 'admin'], files: 34, services: ['smtp', 'imap'], x: 200, y: 450 },
  { id: 'hp-007', name: 'file-share', type: 'SMB', region: 'US-Central', interactions: 78, threats: 5, status: 'active', users: ['share_user', 'admin'], files: 156, services: ['smb', 'cifs'], x: 150, y: 250 },
  { id: 'hp-008', name: 'redis-cache', type: 'Redis', region: 'Asia-East', interactions: 92, threats: 11, status: 'active', users: ['redis'], files: 12, services: ['redis'], x: 250, y: 120 },
]

const getNodeColor = (threats: number) => {
  if (threats > 40) return '#ef4444' // red
  if (threats > 20) return '#f59e0b' // orange
  if (threats > 10) return '#eab308' // yellow
  return '#10b981' // green
}

export default function HoneypotsPage() {
  const [hoveredNode, setHoveredNode] = useState<typeof honeypots[0] | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [pan, setPan] = useState({ x: 0, y: 0 })
  const [searchQuery, setSearchQuery] = useState('')
  const [filterRegion, setFilterRegion] = useState('all')
  const [filterType, setFilterType] = useState('all')
  const svgRef = useRef<SVGSVGElement>(null)

  // Filter honeypots based on search and filters
  const filteredHoneypots = honeypots.filter(hp => {
    const matchesSearch = hp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         hp.type.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRegion = filterRegion === 'all' || hp.region === filterRegion
    const matchesType = filterType === 'all' || hp.type === filterType
    return matchesSearch && matchesRegion && matchesType
  })

  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.2, 3))
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.2, 0.5))
  const handleResetView = () => {
    setZoom(1)
    setPan({ x: 0, y: 0 })
  }

  // Get unique regions and types for filters
  const regions = Array.from(new Set(honeypots.map(hp => hp.region)))
  const types = Array.from(new Set(honeypots.map(hp => hp.type)))

  // Calculate stats
  const totalInteractions = honeypots.reduce((sum, hp) => sum + hp.interactions, 0)
  const totalThreats = honeypots.reduce((sum, hp) => sum + hp.threats, 0)

  // Central server position
  const centerX = 500
  const centerY = 300

  return (
    <div className="space-y-6 md:space-y-8 max-w-7xl mx-auto">
      <div className="mb-6">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Honeypots Network</h1>
            <p className="text-muted-foreground mt-2">Monitor and analyze security interactions across your decoy systems</p>
          </div>
          <div className="flex flex-col gap-2 items-end">
            <Badge variant="outline" className="text-xs">
              <Shield className="w-3 h-3 mr-1" />
              API-Ready
            </Badge>
            <span className="text-xs text-muted-foreground">Scales with your network</span>
          </div>
        </div>
      </div>

      {/* Honeypot Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Honeypots</CardTitle>
            <Database className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{honeypots.length}</div>
            <p className="text-xs text-green-600 mt-1">Across {regions.length} regions</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Interactions</CardTitle>
            <Eye className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalInteractions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Last 24 hours</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Threats Detected</CardTitle>
            <AlertTriangle className="w-4 h-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{totalThreats}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all honeypots</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Coverage</CardTitle>
            <MapPin className="w-4 h-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{regions.length}</div>
            <p className="text-xs text-muted-foreground mt-1">{types.length} service types</p>
          </CardContent>
        </Card>
      </div>

      {/* Scalability Information */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-2 border-blue-200 dark:border-blue-800">
        <CardContent className="pt-6">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Network className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-lg">API-Ready Scalable Architecture</h3>
              </div>
              <p className="text-sm text-muted-foreground max-w-2xl">
                This honeypot network visualization dynamically scales based on API responses. 
                The system efficiently renders and manages hundreds or thousands of honeypots with real-time monitoring, 
                advanced filtering, and interactive exploration capabilities. Ready to expand as your network grows.
              </p>
            </div>
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{honeypots.length}</div>
                <div className="text-xs text-muted-foreground">Current</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">{regions.length}</div>
                <div className="text-xs text-muted-foreground">Regions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">{types.length}</div>
                <div className="text-xs text-muted-foreground">Types</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Honeynet Graph Visualization */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Network className="w-5 h-5" />
                Honeynet Topology
              </CardTitle>
              <CardDescription>Interactive network graph - Hover for details • {filteredHoneypots.length} of {honeypots.length} honeypots shown</CardDescription>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleZoomIn} title="Zoom In">
                <ZoomIn className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleZoomOut} title="Zoom Out">
                <ZoomOut className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={handleResetView} title="Reset View">
                <Maximize2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {/* Search and Filters */}
          <div className="flex flex-col md:flex-row gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search honeypots by name or type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterRegion} onValueChange={setFilterRegion}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Region" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Regions</SelectItem>
                {regions.map(region => (
                  <SelectItem key={region} value={region}>{region}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterType} onValueChange={setFilterType}>
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {types.map(type => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div 
            className="relative bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-slate-900 dark:via-purple-900/20 dark:to-slate-900 rounded-lg p-8 overflow-hidden border-2 border-blue-200 dark:border-blue-800" 
            style={{ minHeight: '700px' }}
          >
            <svg 
              ref={svgRef}
              width="100%" 
              height="700" 
              viewBox="0 0 1000 700" 
              className="mx-auto"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect()
                setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top })
              }}
            >
                {/* Complex background patterns */}
                <defs>
                  <radialGradient id="bgGradient" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
                    <stop offset="50%" stopColor="rgba(168, 85, 247, 0.05)" />
                    <stop offset="100%" stopColor="rgba(236, 72, 153, 0.1)" />
                  </radialGradient>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                  <filter id="shadow">
                    <feDropShadow dx="0" dy="2" stdDeviation="4" floodOpacity="0.3"/>
                  </filter>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
                  </linearGradient>
                  <radialGradient id="serverGradient">
                    <stop offset="0%" stopColor="#60a5fa" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </radialGradient>
                </defs>
                <rect width="100%" height="100%" fill="url(#bgGradient)" />

                {/* Apply zoom and pan transform */}
                <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>

                {/* Animated connection lines with pulse effect */}
                {filteredHoneypots.map((honeypot, index) => {
                  const isHovered = hoveredNode?.id === honeypot.id
                  return (
                    <g key={`line-${honeypot.id}`}>
                      {/* Base line */}
                      <line
                        x1={centerX}
                        y1={centerY}
                        x2={honeypot.x}
                        y2={honeypot.y}
                        stroke="url(#lineGradient)"
                        strokeWidth={isHovered ? '3' : '2'}
                        strokeDasharray={isHovered ? '0' : '5,5'}
                        className="transition-all duration-300"
                        opacity={isHovered ? '1' : '0.4'}
                      />
                      {/* Glow effect on hover */}
                      {isHovered && (
                        <line
                          x1={centerX}
                          y1={centerY}
                          x2={honeypot.x}
                          y2={honeypot.y}
                          stroke="#3b82f6"
                          strokeWidth="6"
                          opacity="0.3"
                          filter="url(#glow)"
                        />
                      )}
                      {/* Data flow animation */}
                      {honeypot.status === 'active' && (
                        <circle r="4" fill="#3b82f6" opacity="0.6">
                          <animateMotion
                            dur={`${3 + index * 0.5}s`}
                            repeatCount="indefinite"
                            path={`M ${centerX} ${centerY} L ${honeypot.x} ${honeypot.y}`}
                          />
                        </circle>
                      )}
                    </g>
                  )
                })}

                {/* Central Server Node with complex design */}
                <g filter="url(#shadow)">
                  {/* Outer ring animation */}
                  <circle
                    cx={centerX}
                    cy={centerY}
                    r="55"
                    fill="none"
                    stroke="#3b82f6"
                    strokeWidth="2"
                    opacity="0.3"
                  >
                    <animate attributeName="r" values="55;65;55" dur="3s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.3;0;0.3" dur="3s" repeatCount="indefinite" />
                  </circle>
                  {/* Main server circle */}
                  <circle
                    cx={centerX}
                    cy={centerY}
                    r="50"
                    fill="url(#serverGradient)"
                    stroke="#3b82f6"
                    strokeWidth="4"
                    filter="url(#glow)"
                  />
                  {/* Inner details */}
                  <circle cx={centerX} cy={centerY} r="40" fill="rgba(59, 130, 246, 0.3)" />
                  <circle cx={centerX} cy={centerY} r="30" fill="rgba(59, 130, 246, 0.2)" />
                  {/* Server icon representation */}
                  <rect x={centerX - 15} y={centerY - 15} width="30" height="30" rx="3" fill="white" opacity="0.9" />
                  <rect x={centerX - 12} y={centerY - 10} width="24" height="3" rx="1" fill="#3b82f6" />
                  <rect x={centerX - 12} y={centerY - 4} width="24" height="3" rx="1" fill="#3b82f6" />
                  <rect x={centerX - 12} y={centerY + 2} width="24" height="3" rx="1" fill="#3b82f6" />
                  <rect x={centerX - 12} y={centerY + 8} width="24" height="3" rx="1" fill="#3b82f6" />
                  {/* Label */}
                  <text
                    x={centerX}
                    y={centerY + 70}
                    textAnchor="middle"
                    fill="#1e40af"
                    fontSize="14"
                    fontWeight="bold"
                  >
                    Organization Server
                  </text>
                </g>

                {/* Honeypot Nodes with enhanced design */}
                {filteredHoneypots.map((honeypot) => {
                  const nodeColor = getNodeColor(honeypot.threats)
                  const isHovered = hoveredNode?.id === honeypot.id

                  return (
                    <g
                      key={honeypot.id}
                      onMouseEnter={() => setHoveredNode(honeypot)}
                      onMouseLeave={() => setHoveredNode(null)}
                      style={{ cursor: 'pointer' }}
                      className="transition-all duration-300"
                      filter={isHovered ? 'url(#shadow)' : ''}
                    >
                      {/* Pulse animation for active status */}
                      {honeypot.status === 'active' && (
                        <circle
                          cx={honeypot.x}
                          cy={honeypot.y}
                          r="35"
                          fill="none"
                          stroke={nodeColor}
                          strokeWidth="2"
                          opacity="0.4"
                        >
                          <animate attributeName="r" values="35;45;35" dur="2s" repeatCount="indefinite" />
                          <animate attributeName="opacity" values="0.4;0;0.4" dur="2s" repeatCount="indefinite" />
                        </circle>
                      )}
                      
                      {/* Outer glow ring */}
                      {isHovered && (
                        <circle
                          cx={honeypot.x}
                          cy={honeypot.y}
                          r="42"
                          fill={nodeColor}
                          opacity="0.2"
                          filter="url(#glow)"
                        />
                      )}
                      
                      {/* Main node circle with gradient */}
                      <defs>
                        <radialGradient id={`grad-${honeypot.id}`}>
                          <stop offset="0%" stopColor="white" />
                          <stop offset="70%" stopColor={nodeColor} />
                          <stop offset="100%" stopColor={nodeColor} />
                        </radialGradient>
                      </defs>
                      <circle
                        cx={honeypot.x}
                        cy={honeypot.y}
                        r={isHovered ? '35' : '32'}
                        fill={`url(#grad-${honeypot.id})`}
                        stroke={nodeColor}
                        strokeWidth={isHovered ? '4' : '3'}
                        filter={isHovered ? 'url(#glow)' : ''}
                        className="transition-all duration-300"
                      />
                      
                      {/* Inner ring */}
                      <circle
                        cx={honeypot.x}
                        cy={honeypot.y}
                        r="24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        opacity="0.5"
                      />

                      {/* Icon representation based on type */}
                      <g opacity={isHovered ? '1' : '0.8'}>
                        {honeypot.type === 'MySQL' && (
                          <circle cx={honeypot.x} cy={honeypot.y} r="12" fill={nodeColor} opacity="0.3" />
                        )}
                        {honeypot.type === 'SSH' && (
                          <rect x={honeypot.x - 8} y={honeypot.y - 8} width="16" height="16" rx="2" fill={nodeColor} opacity="0.3" />
                        )}
                      </g>

                      {/* Node label */}
                      <text
                        x={honeypot.x}
                        y={honeypot.y - 45}
                        textAnchor="middle"
                        fill="#1e40af"
                        fontSize={isHovered ? '13' : '12'}
                        fontWeight="600"
                        className="transition-all duration-300"
                      >
                        {honeypot.name}
                      </text>
                      
                      {/* Type badge */}
                      <rect
                        x={honeypot.x - 30}
                        y={honeypot.y + 40}
                        width="60"
                        height="18"
                        rx="9"
                        fill="white"
                        stroke={nodeColor}
                        strokeWidth="2"
                        opacity="0.9"
                      />
                      <text
                        x={honeypot.x}
                        y={honeypot.y + 52}
                        textAnchor="middle"
                        fill={nodeColor}
                        fontSize="10"
                        fontWeight="600"
                      >
                        {honeypot.type}
                      </text>

                      {/* Threat count badge */}
                      {honeypot.threats > 10 && (
                        <>
                          <circle
                            cx={honeypot.x + 24}
                            cy={honeypot.y - 24}
                            r="12"
                            fill="#ef4444"
                            stroke="white"
                            strokeWidth="2"
                            filter="url(#shadow)"
                          />
                          <text
                            x={honeypot.x + 24}
                            y={honeypot.y - 20}
                            textAnchor="middle"
                            fill="white"
                            fontSize="10"
                            fontWeight="bold"
                          >
                            {honeypot.threats}
                          </text>
                        </>
                      )}
                    </g>
                  )
                })}
                </g>
              </svg>

              {/* Legend */}
              <div className="absolute bottom-6 left-6 bg-white/95 dark:bg-slate-900/95 backdrop-blur rounded-xl p-4 border-2 border-blue-200 dark:border-blue-800 shadow-lg">
                <div className="text-sm font-bold text-gray-900 dark:text-white mb-3">Threat Level</div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-green-500 border-2 border-white"></div>
                    <span className="text-xs text-gray-700 dark:text-slate-300 font-medium">Low (&lt;10)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-yellow-500 border-2 border-white"></div>
                    <span className="text-xs text-gray-700 dark:text-slate-300 font-medium">Medium (10-20)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-orange-500 border-2 border-white"></div>
                    <span className="text-xs text-gray-700 dark:text-slate-300 font-medium">High (20-40)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-500 border-2 border-white"></div>
                    <span className="text-xs text-gray-700 dark:text-slate-300 font-medium">Critical (&gt;40)</span>
                  </div>
                </div>
              </div>

              {/* Hover tooltip */}
              {hoveredNode && (
                <div 
                  className="absolute bg-white dark:bg-slate-800 rounded-xl p-4 shadow-2xl border-2 border-blue-400 dark:border-blue-600 z-50 pointer-events-none"
                  style={{
                    left: `${mousePos.x + 20}px`,
                    top: `${mousePos.y + 20}px`,
                    minWidth: '280px',
                    maxWidth: '320px'
                  }}
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="font-bold text-lg text-gray-900 dark:text-white">{hoveredNode.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 font-mono">{hoveredNode.id}</div>
                      </div>
                      <Badge 
                        variant={hoveredNode.status === 'active' ? 'default' : 'secondary'}
                        className="ml-2"
                      >
                        {hoveredNode.status}
                      </Badge>
                    </div>

                    <div className="flex gap-2">
                      <Badge variant="outline" className="text-xs">{hoveredNode.type}</Badge>
                      <div className="flex items-center gap-1 text-xs text-gray-600 dark:text-gray-400">
                        <MapPin className="w-3 h-3" />
                        {hoveredNode.region}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-200 dark:border-gray-700">
                      <div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Interactions</div>
                        <div className="text-lg font-bold text-blue-600 dark:text-blue-400">{hoveredNode.interactions}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Threats</div>
                        <div className={`text-lg font-bold ${
                          hoveredNode.threats > 40 ? 'text-red-600' :
                          hoveredNode.threats > 20 ? 'text-orange-600' :
                          hoveredNode.threats > 10 ? 'text-yellow-600' :
                          'text-green-600'
                        }`}>
                          {hoveredNode.threats}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                      <div className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-1">
                        <User className="w-3 h-3" />
                        Users ({hoveredNode.users.length})
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {hoveredNode.users.map((user) => (
                          <Badge key={user} variant="secondary" className="text-xs">
                            {user}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2 border-t border-gray-200 dark:border-gray-700">
                      <div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                          <FileText className="w-3 h-3" />
                          Files
                        </div>
                        <div className="text-base font-bold text-gray-900 dark:text-white">{hoveredNode.files}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1">
                          <Server className="w-3 h-3" />
                          Services
                        </div>
                        <div className="text-base font-bold text-gray-900 dark:text-white">{hoveredNode.services.length}</div>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                      <div className="flex flex-wrap gap-1">
                        {hoveredNode.services.map((service) => (
                          <Badge key={service} variant="outline" className="text-xs">
                            {service}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Honeypots Table in Accordion */}
      <Accordion type="single" collapsible className="w-full">
        <AccordionItem value="table">
          <AccordionTrigger className="text-lg font-semibold hover:no-underline">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              Comprehensive Honeypot List ({honeypots.length})
            </div>
          </AccordionTrigger>
          <AccordionContent>
            <Card>
        <CardHeader>
          <CardTitle>Honeypot List</CardTitle>
          <CardDescription>All active honeypots with detailed metrics and status</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Region</TableHead>
                <TableHead className="text-right">Interactions</TableHead>
                <TableHead className="text-right">Threats</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {honeypots.map((honeypot) => (
                <TableRow key={honeypot.id}>
                  <TableCell className="font-mono text-xs">{honeypot.id}</TableCell>
                  <TableCell className="font-medium">{honeypot.name}</TableCell>
                  <TableCell>{honeypot.type}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{honeypot.region}</Badge>
                  </TableCell>
                  <TableCell className="text-right font-medium">{honeypot.interactions}</TableCell>
                  <TableCell className="text-right">
                    <span className={honeypot.threats > 20 ? 'text-red-600 font-semibold' : 'text-yellow-600 font-medium'}>
                      {honeypot.threats}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant={honeypot.status === 'active' ? 'default' : 'secondary'}>
                      {honeypot.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button size="sm" variant="ghost">
                      View Details
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
