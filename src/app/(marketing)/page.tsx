'use client'

import Link from 'next/link'
import Image from 'next/image'
import {
  ArrowRight,
  Users,
  Sparkles,
  BarChart3,
  Globe,
  CheckCircle,
  Star,
  Zap,
  Target,
  Brain,
  Database,
  Play,
} from 'lucide-react'
import { Button, Card } from '@/components/ui'
import { AIWorkflow } from '@/components/landing/ai-workflow'
import BlurText from '@/components/reactbits/BlurText'
import CountUp from '@/components/reactbits/CountUp'
import ShinyText from '@/components/reactbits/ShinyText'
import SpotlightCard from '@/components/reactbits/SpotlightCard'
import { LaserFlow } from '@/components/LaserFlow'
import Magnet from '@/components/reactbits/Magnet'
import InfiniteScroll from '@/components/reactbits/InfiniteScroll'
import TiltedCard from '@/components/reactbits/TiltedCard'
import { HeroReveal, ScaleReveal, StaggerReveal, StaggerItem, useLoadingState } from '@/components/ui/GSAPLoader'
import { motion } from 'framer-motion'

export default function LandingPage() {
  const { isLoaded } = useLoadingState()

  return (
    <>
      {/* Hero Section with Laser Flow */}
      <section className="relative min-h-screen flex flex-col overflow-hidden">
        {/* Laser Flow Background - Animated reveal */}
        <motion.div
          className="absolute inset-0 -z-10 bg-black"
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
        >
          <LaserFlow
            color="#c9a227"
            verticalSizing={1.8}
            horizontalSizing={0.6}
            fogIntensity={0.5}
            wispIntensity={4}
            flowSpeed={0.3}
          />
        </motion.div>

        {/* Hero Content */}
        <div className="flex-1 flex items-center pt-24 pb-8">
          <div className="container-page w-full">
            <HeroReveal>
              <div className="max-w-4xl mx-auto text-center mb-12">
                {/* Badge */}
                <motion.div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 shadow-sm mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  <Sparkles className="w-4 h-4 text-primary-400" />
                  <ShinyText
                    text="AI-Powered Guest Intelligence"
                    className="text-sm font-medium !text-primary-300"
                    speed={3}
                  />
                </motion.div>

                {/* Headline with BlurText animation */}
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                >
                  <BlurText
                    text="Know your guests before they arrive"
                    className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight justify-center"
                    delay={80}
                    animateBy="words"
                  />
                </motion.div>

                {/* Subheadline */}
                <motion.p
                  className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.5 }}
                >
                  Transform guest data into revenue. LuxeCRM helps luxury hotels
                  deliver personalized experiences and maximize upselling with
                  intelligent automation.
                </motion.p>

                {/* CTA buttons with Magnet effect */}
                <motion.div
                  className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isLoaded ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.6 }}
                >
                  <Magnet padding={50} magnetStrength={3}>
                    <Link href="#demo">
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-primary-500 to-primary-600 text-black shadow-lg shadow-primary-500/25 px-8 hover:shadow-xl hover:shadow-primary-500/30 transition-all"
                      >
                        Request Demo
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                  </Magnet>
                  <Magnet padding={50} magnetStrength={3}>
                    <Link href="/dashboard">
                      <Button
                        variant="outline"
                        size="lg"
                        className="px-8 bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20"
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Watch Demo
                      </Button>
                    </Link>
                  </Magnet>
                </motion.div>

                {/* Social proof */}
                <motion.div
                  className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-neutral-400"
                  initial={{ opacity: 0 }}
                  animate={isLoaded ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {[1, 2, 3, 4].map(i => (
                        <div
                          key={i}
                          className="w-7 h-7 rounded-full bg-gradient-to-br from-neutral-600 to-neutral-700 border-2 border-neutral-800 shadow-sm"
                        />
                      ))}
                    </div>
                    <span>500+ hotels worldwide</span>
                  </div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(i => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-primary-500 text-primary-500"
                      />
                    ))}
                    <span className="ml-1">4.9/5 rating</span>
                  </div>
                </motion.div>
              </div>
            </HeroReveal>

            {/* Dashboard Preview - Scale reveal */}
            <ScaleReveal className="max-w-5xl mx-auto">
              <div className="relative">
                {/* Glow effect behind dashboard */}
                <div className="absolute -inset-4 bg-gradient-to-r from-navy-500/20 via-primary-500/20 to-navy-500/20 rounded-3xl blur-2xl" />

                {/* Dashboard container */}
                <div className="relative bg-white/80 backdrop-blur-xl rounded-2xl shadow-2xl shadow-navy-500/10 border border-white/50 overflow-hidden">
                  {/* Browser-like header */}
                  <div className="flex items-center gap-2 px-4 py-3 bg-neutral-100/80 border-b border-neutral-200/50">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-400" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-green-400" />
                    </div>
                    <div className="flex-1 flex justify-center">
                      <div className="px-4 py-1 bg-white/80 rounded-md text-xs text-neutral-500 border border-neutral-200/50">
                        app.luxecrm.com/dashboard
                      </div>
                    </div>
                  </div>

                  {/* Dashboard screenshot placeholder */}
                  <div className="aspect-[16/9] bg-gradient-to-br from-neutral-50 to-neutral-100 relative overflow-hidden">
                    {/* Simulated dashboard UI */}
                    <div className="absolute inset-0 p-4">
                      {/* Sidebar */}
                      <div className="absolute left-0 top-0 bottom-0 w-48 bg-white/90 border-r border-neutral-200/50 p-3">
                        <div className="flex items-center gap-2 mb-4">
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-navy-500 to-primary-500" />
                          <span className="font-semibold text-sm">LuxeCRM</span>
                        </div>
                        <div className="space-y-1">
                          {['Dashboard', 'Guests', 'Reservations', 'Upsells', 'Analytics'].map((item, i) => (
                            <div
                              key={item}
                              className={`px-3 py-2 rounded-lg text-xs ${i === 0 ? 'bg-navy-50 text-navy-600 font-medium' : 'text-neutral-500'}`}
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Main content area */}
                      <div className="ml-52 space-y-4">
                        {/* Header */}
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="text-lg font-semibold">Welcome back</div>
                            <div className="text-xs text-neutral-500">Here's what's happening today</div>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-neutral-200" />
                        </div>

                        {/* Stats cards */}
                        <div className="grid grid-cols-4 gap-3">
                          {[
                            { label: 'Arrivals Today', value: '24' },
                            { label: 'VIP Guests', value: '8' },
                            { label: 'Upsell Revenue', value: '$4.2K' },
                            { label: 'Satisfaction', value: '98%' },
                          ].map((stat) => (
                            <div key={stat.label} className="bg-white rounded-xl p-3 border border-neutral-200/50 shadow-sm">
                              <div className="text-xl font-bold text-navy-600">{stat.value}</div>
                              <div className="text-[10px] text-neutral-500">{stat.label}</div>
                            </div>
                          ))}
                        </div>

                        {/* Chart placeholder */}
                        <div className="grid grid-cols-3 gap-3">
                          <div className="col-span-2 bg-white rounded-xl p-3 border border-neutral-200/50 shadow-sm">
                            <div className="text-xs font-medium mb-2">Revenue Overview</div>
                            <div className="h-24 flex items-end gap-1">
                              {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88].map((h, i) => (
                                <div
                                  key={i}
                                  className="flex-1 bg-gradient-to-t from-navy-500 to-primary-400 rounded-t"
                                  style={{ height: `${h}%` }}
                                />
                              ))}
                            </div>
                          </div>
                          <div className="bg-white rounded-xl p-3 border border-neutral-200/50 shadow-sm">
                            <div className="text-xs font-medium mb-2">Guest Segments</div>
                            <div className="space-y-2">
                              {[
                                { label: 'VIP', pct: 25, color: 'bg-primary-500' },
                                { label: 'Business', pct: 35, color: 'bg-navy-500' },
                                { label: 'Leisure', pct: 40, color: 'bg-navy-300' },
                              ].map((seg) => (
                                <div key={seg.label} className="space-y-1">
                                  <div className="flex justify-between text-[9px]">
                                    <span>{seg.label}</span>
                                    <span>{seg.pct}%</span>
                                  </div>
                                  <div className="h-1.5 bg-neutral-100 rounded-full overflow-hidden">
                                    <div className={`h-full ${seg.color} rounded-full`} style={{ width: `${seg.pct}%` }} />
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScaleReveal>
          </div>
        </div>
      </section>

      {/* Trusted By - Infinite Scroll Logos */}
      <section className="py-12 bg-neutral-50 border-y border-neutral-200">
        <div className="container-page mb-6">
          <p className="text-center text-sm font-medium text-neutral-500 uppercase tracking-wider">
            Trusted by leading hotels worldwide
          </p>
        </div>
        <InfiniteScroll speed="slow" pauseOnHover={true}>
          {[
            'Four Seasons',
            'The Ritz-Carlton',
            'Mandarin Oriental',
            'St. Regis',
            'Park Hyatt',
            'Aman Resorts',
            'Belmond',
            'Rosewood',
          ].map((hotel) => (
            <div
              key={hotel}
              className="flex items-center justify-center px-8 py-4 bg-white rounded-xl border border-neutral-200 shadow-sm min-w-[180px]"
            >
              <span className="font-display text-lg font-semibold text-neutral-400">
                {hotel}
              </span>
            </div>
          ))}
        </InfiniteScroll>
      </section>

      {/* Feature Grid with SpotlightCard */}
      <section id="features" className="section-padding bg-white">
        <div className="container-page">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              Everything you need to delight guests
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              From pre-arrival personalization to post-stay follow-ups, LuxeCRM
              covers the entire guest journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Users className="w-6 h-6" />}
              title="Guest 360 View"
              description="Complete guest profiles with purchase history, preferences, and behavioral insights all in one place."
              color="navy"
            />
            <FeatureCard
              icon={<Sparkles className="w-6 h-6" />}
              title="Automated Upselling"
              description="AI-powered recommendations that suggest the right offer to the right guest at the right time."
              color="primary"
            />
            <FeatureCard
              icon={<BarChart3 className="w-6 h-6" />}
              title="Revenue Analytics"
              description="Track upsell performance, guest lifetime value, and revenue metrics with beautiful dashboards."
              color="navy"
            />
            <FeatureCard
              icon={<Target className="w-6 h-6" />}
              title="Smart Segmentation"
              description="Automatically tag guests based on behavior and preferences for targeted marketing."
              color="primary"
            />
            <FeatureCard
              icon={<Zap className="w-6 h-6" />}
              title="Real-time Alerts"
              description="Get notified when VIP guests arrive or when upsell opportunities arise."
              color="navy"
            />
            <FeatureCard
              icon={<Globe className="w-6 h-6" />}
              title="Multi-channel Outreach"
              description="Send personalized offers via email, WhatsApp, or SMS with one click."
              color="primary"
            />
          </div>
        </div>
      </section>

      {/* AI Workflow Section */}
      <section className="section-padding bg-neutral-50 overflow-hidden">
        <div className="container-page">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-navy-50 border border-navy-100 mb-6">
              <Brain className="w-4 h-4 text-navy-600" />
              <span className="text-sm font-medium text-navy-700">
                Powered by AI
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              See How Our AI Works
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              From data collection to personalized outreach — watch how LuxeCRM
              transforms guest information into revenue opportunities.
            </p>
          </div>

          <AIWorkflow />

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <AIFeatureCard
              icon={<Database className="w-5 h-5" />}
              title="Unified Data Layer"
              description="All guest data from your PMS, POS, and third-party systems flows into one intelligent hub."
            />
            <AIFeatureCard
              icon={<Brain className="w-5 h-5" />}
              title="Real-time Processing"
              description="Our AI analyzes patterns, preferences, and behaviors to generate insights instantly."
            />
            <AIFeatureCard
              icon={<Sparkles className="w-5 h-5" />}
              title="Smart Automation"
              description="Personalized offers are automatically sent through the optimal channel at the perfect time."
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="section-padding bg-white">
        <div className="container-page">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
              How LuxeCRM works
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              Get started in minutes, see results in days.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            <StepCard
              step={1}
              title="Connect Your PMS"
              description="Integrate with your property management system in minutes. We support all major platforms."
            />
            <StepCard
              step={2}
              title="Build Guest Profiles"
              description="Our AI automatically enriches profiles with preferences, tags, and spend patterns."
            />
            <StepCard
              step={3}
              title="Boost Revenue"
              description="Start sending targeted upsell offers and watch your ancillary revenue grow."
            />
          </div>
        </div>
      </section>

      {/* Stats Section with CountUp animation */}
      <section className="section-padding bg-gradient-to-br from-navy-500 to-navy-700 text-white">
        <div className="container-page">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            <StatCard value={32} suffix="%" label="Average upsell increase" />
            <StatCard value={47} prefix="$" label="Additional RevPAR" />
            <StatCard value={89} suffix="%" label="Guest satisfaction rate" />
            <StatCard value={3} suffix="x" label="ROI within 6 months" />
          </div>
        </div>
      </section>

      {/* Testimonial with TiltedCard effect */}
      <section className="section-padding bg-white overflow-hidden">
        <div className="container-page">
          <div className="max-w-4xl mx-auto">
            <TiltedCard rotateAmplitude={8} scaleOnHover={1.02}>
              <div className="p-8 sm:p-12 bg-gradient-to-br from-neutral-50 to-white rounded-2xl border border-neutral-200 shadow-lg text-center">
                <div className="flex justify-center mb-6">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star
                      key={i}
                      className="w-6 h-6 fill-primary-500 text-primary-500"
                    />
                  ))}
                </div>
                <blockquote className="font-display text-2xl sm:text-3xl text-neutral-900 mb-8">
                  "LuxeCRM transformed how we understand and serve our guests.
                  Our spa upsells increased by 45% in the first quarter."
                </blockquote>
                <div>
                  <p className="font-semibold text-neutral-900">Maria Santos</p>
                  <p className="text-neutral-500">
                    Director of Guest Experience, The Grand Resort
                  </p>
                </div>
              </div>
            </TiltedCard>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="demo" className="section-padding bg-neutral-900">
        <div className="container-page">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
              Ready to transform your guest experience?
            </h2>
            <p className="text-lg text-neutral-400 mb-10">
              Join 500+ hotels already using LuxeCRM to increase revenue and
              delight guests. No credit card required.
            </p>

            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your work email"
                className="flex-1 px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
              <Magnet padding={40} magnetStrength={2.5}>
                <Button
                  type="submit"
                  size="lg"
                  className="bg-primary-500 hover:bg-primary-600 whitespace-nowrap"
                >
                  Request Demo
                </Button>
              </Magnet>
            </form>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-500">
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success-500" />
                Free 14-day trial
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success-500" />
                No credit card required
              </span>
              <span className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-success-500" />
                Setup in minutes
              </span>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

// Feature Card Component with SpotlightCard effect
function FeatureCard({
  icon,
  title,
  description,
  color,
}: {
  icon: React.ReactNode
  title: string
  description: string
  color: 'navy' | 'primary'
}) {
  const colorClasses = {
    navy: 'bg-navy-50 text-navy-600',
    primary: 'bg-primary-50 text-primary-600',
  }

  const spotlightColors = {
    navy: 'rgba(30, 58, 95, 0.1)',
    primary: 'rgba(201, 162, 39, 0.15)',
  }

  return (
    <SpotlightCard
      className="rounded-xl border border-neutral-200 bg-white shadow-card"
      spotlightColor={spotlightColors[color]}
    >
      <div className="p-6">
        <div
          className={`w-12 h-12 rounded-lg ${colorClasses[color]} flex items-center justify-center mb-4`}
        >
          {icon}
        </div>
        <h3 className="font-semibold text-lg text-neutral-900 mb-2">{title}</h3>
        <p className="text-neutral-600">{description}</p>
      </div>
    </SpotlightCard>
  )
}

// Step Card Component
function StepCard({
  step,
  title,
  description,
}: {
  step: number
  title: string
  description: string
}) {
  return (
    <div className="text-center">
      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-navy-500 to-primary-500 text-white text-2xl font-bold flex items-center justify-center mx-auto mb-6 shadow-lg shadow-navy-500/25">
        {step}
      </div>
      <h3 className="font-semibold text-xl text-neutral-900 mb-3">{title}</h3>
      <p className="text-neutral-600">{description}</p>
    </div>
  )
}

// Stat Card Component with CountUp animation
function StatCard({
  value,
  label,
  prefix = '',
  suffix = '',
}: {
  value: number
  label: string
  prefix?: string
  suffix?: string
}) {
  return (
    <div className="text-center">
      <div className="font-display text-4xl sm:text-5xl font-bold text-white mb-2">
        <CountUp
          to={value}
          from={0}
          duration={2.5}
          prefix={prefix}
          suffix={suffix}
          separator=","
        />
      </div>
      <div className="text-primary-200">{label}</div>
    </div>
  )
}

// AI Feature Card Component
function AIFeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <SpotlightCard
      className="rounded-xl bg-white border border-neutral-200 shadow-sm"
      spotlightColor="rgba(30, 58, 95, 0.08)"
    >
      <div className="flex items-start gap-4 p-5">
        <div className="p-2.5 rounded-lg bg-gradient-to-br from-navy-50 to-primary-50 text-navy-600">
          {icon}
        </div>
        <div>
          <h4 className="font-semibold text-neutral-900 mb-1">{title}</h4>
          <p className="text-sm text-neutral-600">{description}</p>
        </div>
      </div>
    </SpotlightCard>
  )
}
