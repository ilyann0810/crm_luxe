import {
  Users,
  TrendingUp,
  Calendar,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui'
import { ArrivalsWidget } from '@/components/dashboard/arrivals-widget'
import { formatCurrency } from '@/lib/utils'

// Mock dashboard stats
const stats = {
  todayArrivals: 12,
  todayDepartures: 8,
  occupancy: 87,
  pendingUpsells: 24,
  revenue: {
    today: 15420,
    todayChange: 12.5,
    week: 98750,
    weekChange: 8.2,
    month: 425000,
    monthChange: -2.1,
  },
  upsellConversion: 34,
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-display font-semibold text-neutral-900">
          Dashboard
        </h1>
        <p className="text-sm text-neutral-500">
          Welcome back! Here's what's happening today.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Arrivals"
          value={stats.todayArrivals.toString()}
          icon={<Calendar className="w-5 h-5" />}
          color="navy"
        />
        <StatCard
          title="Occupancy Rate"
          value={`${stats.occupancy}%`}
          icon={<Users className="w-5 h-5" />}
          color="primary"
        />
        <StatCard
          title="Today's Revenue"
          value={formatCurrency(stats.revenue.today)}
          change={stats.revenue.todayChange}
          icon={<TrendingUp className="w-5 h-5" />}
          color="success"
        />
        <StatCard
          title="Pending Upsells"
          value={stats.pendingUpsells.toString()}
          icon={<Sparkles className="w-5 h-5" />}
          color="warning"
        />
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Arrivals widget - spans 2 columns */}
        <div className="lg:col-span-2">
          <ArrivalsWidget />
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Revenue summary */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Revenue Overview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <RevenueItem
                label="This Week"
                value={stats.revenue.week}
                change={stats.revenue.weekChange}
              />
              <RevenueItem
                label="This Month"
                value={stats.revenue.month}
                change={stats.revenue.monthChange}
              />
              <div className="pt-4 border-t border-neutral-100">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-neutral-600">Upsell Conversion</span>
                  <span className="text-sm font-semibold text-neutral-900">
                    {stats.upsellConversion}%
                  </span>
                </div>
                <div className="w-full bg-neutral-100 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full"
                    style={{ width: `${stats.upsellConversion}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <QuickAction
                label="Send batch upsell offers"
                count={8}
                color="primary"
              />
              <QuickAction
                label="VIP arrivals today"
                count={3}
                color="navy"
              />
              <QuickAction
                label="Pending feedback requests"
                count={12}
                color="neutral"
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function StatCard({
  title,
  value,
  change,
  icon,
  color,
}: {
  title: string
  value: string
  change?: number
  icon: React.ReactNode
  color: 'navy' | 'primary' | 'success' | 'warning'
}) {
  const colorClasses = {
    navy: 'bg-navy-50 text-navy-600',
    primary: 'bg-primary-50 text-primary-600',
    success: 'bg-success-50 text-success-600',
    warning: 'bg-warning-50 text-warning-600',
  }

  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-neutral-500 mb-1">{title}</p>
            <p className="text-2xl font-semibold text-neutral-900">{value}</p>
            {change !== undefined && (
              <div
                className={`flex items-center gap-1 mt-1 text-sm ${
                  change >= 0 ? 'text-success-600' : 'text-error-600'
                }`}
              >
                {change >= 0 ? (
                  <ArrowUpRight className="w-4 h-4" />
                ) : (
                  <ArrowDownRight className="w-4 h-4" />
                )}
                {Math.abs(change)}% vs yesterday
              </div>
            )}
          </div>
          <div
            className={`w-10 h-10 rounded-lg ${colorClasses[color]} flex items-center justify-center`}
          >
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function RevenueItem({
  label,
  value,
  change,
}: {
  label: string
  value: number
  change: number
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-neutral-600">{label}</span>
      <div className="text-right">
        <span className="text-sm font-semibold text-neutral-900">
          {formatCurrency(value)}
        </span>
        <span
          className={`ml-2 text-xs ${
            change >= 0 ? 'text-success-600' : 'text-error-600'
          }`}
        >
          {change >= 0 ? '+' : ''}
          {change}%
        </span>
      </div>
    </div>
  )
}

function QuickAction({
  label,
  count,
  color,
}: {
  label: string
  count: number
  color: 'primary' | 'navy' | 'neutral'
}) {
  const colorClasses = {
    primary: 'bg-primary-100 text-primary-700',
    navy: 'bg-navy-100 text-navy-700',
    neutral: 'bg-neutral-100 text-neutral-700',
  }

  return (
    <button className="w-full flex items-center justify-between p-3 rounded-lg hover:bg-neutral-50 transition-colors text-left">
      <span className="text-sm text-neutral-700">{label}</span>
      <span
        className={`text-xs font-medium px-2 py-1 rounded-full ${colorClasses[color]}`}
      >
        {count}
      </span>
    </button>
  )
}
