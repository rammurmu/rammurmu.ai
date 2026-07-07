"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SectionTitle, FadeIn } from "./motion-wrapper"
import { motion } from "framer-motion"
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from "recharts"
import { ArrowUpRight, ArrowDownRight, Users, Eye, Clock, MousePointerClick, Globe } from "lucide-react"

// Brand-aligned chart palette from CLAUDE.md design system
const BRAND = {
  orange:  "#f97316",
  amber:   "#f59e0b",
  purple:  "#a78bfa",
  green:   "#34d399",
  blue:    "#38bdf8",
}
const PIE_COLORS = [BRAND.orange, BRAND.blue, BRAND.purple, BRAND.green, BRAND.amber]

// Sample analytics data
const visitorData = [
  { name: "Jan", visitors: 450, pageViews: 1200 },
  { name: "Feb", visitors: 520, pageViews: 1400 },
  { name: "Mar", visitors: 600, pageViews: 1600 },
  { name: "Apr", visitors: 580, pageViews: 1500 },
  { name: "May", visitors: 700, pageViews: 1800 },
  { name: "Jun", visitors: 750, pageViews: 2000 },
  { name: "Jul", visitors: 790, pageViews: 2100 },
]

const pageViewsData = [
  { name: "Home",     views: 2500 },
  { name: "Projects", views: 1800 },
  { name: "Blog",     views: 1200 },
  { name: "About",    views: 900  },
  { name: "Contact",  views: 600  },
]

const locationData = [
  { name: "India",          value: 35 },
  { name: "United States",  value: 28 },
  { name: "United Kingdom", value: 14 },
  { name: "Germany",        value: 12 },
  { name: "Others",         value: 11 },
]

const referrerData = [
  { name: "Direct",   value: 35 },
  { name: "Google",   value: 30 },
  { name: "LinkedIn", value: 15 },
  { name: "GitHub",   value: 12 },
  { name: "Twitter",  value: 8  },
]

// Content engagement — real RunAsh projects matching the portfolio
const contentData = [
  { name: "RunAsh AI Labs",    views: 1400, engagement: 88 },
  { name: "RunAsh Live",       views: 1200, engagement: 82 },
  { name: "RunAsh Commerce",   views: 980,  engagement: 76 },
  { name: "RunAshChat",        views: 850,  engagement: 72 },
  { name: "RunAsh Industries", views: 700,  engagement: 65 },
]

const PERIODS = ["7d", "30d", "90d"] as const
type Period = typeof PERIODS[number]

const summaryCards = (totalVisitors: number, totalPageViews: number) => [
  {
    label: "Total Visitors",
    value: totalVisitors.toLocaleString(),
    icon: Users,
    change: "+12%",
    positive: true,
  },
  {
    label: "Page Views",
    value: totalPageViews.toLocaleString(),
    icon: Eye,
    change: "+18%",
    positive: true,
  },
  {
    label: "Avg. Time on Site",
    value: "2m 45s",
    icon: Clock,
    change: "+5%",
    positive: true,
  },
  {
    label: "Bounce Rate",
    value: "32%",
    icon: MousePointerClick,
    change: "−3%",
    positive: true, // lower bounce = good
  },
]

export default function AnalyticsDashboard() {
  const [period, setPeriod] = useState<Period>("7d")

  const totalVisitors  = visitorData.reduce((sum, d) => sum + d.visitors, 0)
  const totalPageViews = visitorData.reduce((sum, d) => sum + d.pageViews, 0)
  const cards = summaryCards(totalVisitors, totalPageViews)

  return (
    <section id="analytics" className="relative py-24 overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute top-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2 rounded-full opacity-[0.06] blur-3xl"
        style={{ background: "linear-gradient(135deg, #f97316, #f59e0b)" }}
      />

      <div className="container relative mx-auto px-4">
        <FadeIn>
          <span className="mx-auto mb-4 flex w-fit items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/5 px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-orange-500">
            Analytics
          </span>
        </FadeIn>

        <SectionTitle>Portfolio Analytics</SectionTitle>

        <FadeIn delay={2}>
          <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto mb-12">
            Track the performance of my portfolio website with real-time analytics and insights.
          </p>
        </FadeIn>

        <Tabs defaultValue="overview" className="space-y-6">
          {/* Tab header row */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <TabsList className="bg-muted/60 border border-border/60">
              {["overview", "traffic", "content", "locations"].map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="capitalize data-[state=active]:bg-orange-500 data-[state=active]:text-white"
                >
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>

            {/* Period selector — plain buttons, NOT TabsTrigger */}
            <div className="flex items-center gap-1 rounded-lg border border-border/60 bg-muted/60 p-1">
              {PERIODS.map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
                    period === p
                      ? "bg-orange-500 text-white"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Overview tab */}
          <TabsContent value="overview" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {cards.map((card, i) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.1 }}
                >
                  <Card className="border-border/60 bg-background/80 backdrop-blur-sm hover:border-orange-500/30 transition-colors">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                      <CardTitle className="text-sm font-medium">{card.label}</CardTitle>
                      <card.icon className="h-4 w-4 text-orange-500" />
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{card.value}</div>
                      <p className="text-xs text-muted-foreground flex items-center gap-0.5 mt-1">
                        {card.positive
                          ? <ArrowUpRight className="h-3 w-3 text-emerald-500" />
                          : <ArrowDownRight className="h-3 w-3 text-red-400" />
                        }
                        <span className={card.positive ? "text-emerald-500" : "text-red-400"}>
                          {card.change}
                        </span>
                        <span className="ml-1">vs previous period</span>
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card className="border-border/60 bg-background/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Visitors &amp; Page Views</CardTitle>
                  <CardDescription>Trend over the last {period}</CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={visitorData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip contentStyle={{ background: "var(--bg, #111)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                      <Legend />
                      <Line type="monotone" dataKey="visitors"  stroke={BRAND.orange} strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
                      <Line type="monotone" dataKey="pageViews" stroke={BRAND.amber}  strokeWidth={2} dot={false} activeDot={{ r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-border/60 bg-background/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Page Views by Section</CardTitle>
                  <CardDescription>Most popular sections of the portfolio</CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={pageViewsData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                      <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip contentStyle={{ background: "var(--bg, #111)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                      <Bar dataKey="views" fill={BRAND.orange} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Traffic tab */}
          <TabsContent value="traffic" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card className="border-border/60 bg-background/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Traffic Sources</CardTitle>
                  <CardDescription>Where visitors are coming from</CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={referrerData} cx="50%" cy="50%" outerRadius={80} dataKey="value"
                        label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                        labelLine={false}
                      >
                        {referrerData.map((_, i) => (
                          <Cell key={`ref-${i}`} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: "var(--bg, #111)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-border/60 bg-background/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Traffic by Device</CardTitle>
                  <CardDescription>Devices used to access the portfolio</CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={[
                        { name: "Mobile",  value: 45 },
                        { name: "Desktop", value: 40 },
                        { name: "Tablet",  value: 15 },
                      ]}
                      layout="vertical"
                      margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                      <XAxis type="number" tick={{ fontSize: 12 }} />
                      <YAxis dataKey="name" type="category" tick={{ fontSize: 12 }} />
                      <Tooltip contentStyle={{ background: "var(--bg, #111)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                      <Bar dataKey="value" fill={BRAND.blue} radius={[0, 4, 4, 0]} name="Percentage %" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Content tab */}
          <TabsContent value="content" className="space-y-4">
            <Card className="border-border/60 bg-background/80 backdrop-blur-sm">
              <CardHeader>
                <CardTitle>Content Engagement</CardTitle>
                <CardDescription>Most engaging projects on the portfolio</CardDescription>
              </CardHeader>
              <CardContent className="h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={contentData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                    <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                    <YAxis yAxisId="left"  orientation="left"  stroke={BRAND.orange} tick={{ fontSize: 12 }} />
                    <YAxis yAxisId="right" orientation="right" stroke={BRAND.purple} tick={{ fontSize: 12 }} />
                    <Tooltip contentStyle={{ background: "var(--bg, #111)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                    <Legend />
                    <Bar yAxisId="left"  dataKey="views"      fill={BRAND.orange} radius={[4, 4, 0, 0]} name="Views" />
                    <Bar yAxisId="right" dataKey="engagement" fill={BRAND.purple} radius={[4, 4, 0, 0]} name="Engagement Score" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Locations tab */}
          <TabsContent value="locations" className="space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Card className="border-border/60 bg-background/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Visitor Locations</CardTitle>
                  <CardDescription>Geographic distribution of visitors</CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={locationData} cx="50%" cy="50%" outerRadius={80} dataKey="value"
                        label={({ name, value }) => `${name}: ${value}%`}
                        labelLine={false}
                      >
                        {locationData.map((_, i) => (
                          <Cell key={`loc-${i}`} fill={PIE_COLORS[i % PIE_COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ background: "var(--bg, #111)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="border-border/60 bg-background/80 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle>Top Cities</CardTitle>
                  <CardDescription>Cities with the most visitors</CardDescription>
                </CardHeader>
                <CardContent className="h-80">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-orange-500" />
                      <span className="font-medium text-sm">Global Reach</span>
                    </div>
                    <span className="text-xs text-muted-foreground">25 countries · 120+ cities</span>
                  </div>
                  <ResponsiveContainer width="100%" height="80%">
                    <BarChart
                      data={[
                        { name: "Bokaro",        value: 18 },
                        { name: "Ranchi",         value: 14 },
                        { name: "Bangalore",      value: 12 },
                        { name: "San Francisco",  value: 10 },
                        { name: "New York",       value: 8  },
                        { name: "London",         value: 7  },
                        { name: "Berlin",         value: 5  },
                      ]}
                      layout="vertical"
                      margin={{ top: 5, right: 20, left: 10, bottom: 5 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                      <XAxis type="number" tick={{ fontSize: 12 }} />
                      <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} />
                      <Tooltip contentStyle={{ background: "var(--bg, #111)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8 }} />
                      <Bar dataKey="value" fill={BRAND.green} radius={[0, 4, 4, 0]} name="%" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
