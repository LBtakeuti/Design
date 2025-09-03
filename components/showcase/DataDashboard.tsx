'use client'

import { useState, useEffect } from 'react'
import { TrendingUp, TrendingDown, Users, DollarSign, ShoppingCart, Activity } from 'lucide-react'

interface ChartData {
  label: string
  value: number
}

export default function DataDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('7d')
  const [animatedValues, setAnimatedValues] = useState({
    revenue: 0,
    users: 0,
    orders: 0,
    conversion: 0,
  })

  const targetValues = {
    revenue: 48293,
    users: 3847,
    orders: 284,
    conversion: 7.4,
  }

  useEffect(() => {
    const duration = 1000
    const steps = 60
    const interval = duration / steps

    let step = 0
    const timer = setInterval(() => {
      step++
      const progress = step / steps

      setAnimatedValues({
        revenue: Math.floor(targetValues.revenue * progress),
        users: Math.floor(targetValues.users * progress),
        orders: Math.floor(targetValues.orders * progress),
        conversion: Number((targetValues.conversion * progress).toFixed(1)),
      })

      if (step >= steps) {
        clearInterval(timer)
      }
    }, interval)

    return () => clearInterval(timer)
  }, [])

  const chartData: ChartData[] = [
    { label: 'Mon', value: 65 },
    { label: 'Tue', value: 78 },
    { label: 'Wed', value: 85 },
    { label: 'Thu', value: 72 },
    { label: 'Fri', value: 89 },
    { label: 'Sat', value: 95 },
    { label: 'Sun', value: 88 },
  ]

  const pieData = [
    { label: 'Desktop', value: 45, color: 'from-blue-400 to-blue-600' },
    { label: 'Mobile', value: 35, color: 'from-purple-400 to-purple-600' },
    { label: 'Tablet', value: 20, color: 'from-pink-400 to-pink-600' },
  ]

  return (
    <div className="h-full bg-gray-50 p-6 overflow-y-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
        <div className="flex gap-2 mt-3">
          {['24h', '7d', '30d', '12m'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                selectedPeriod === period
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ${animatedValues.revenue.toLocaleString()}
              </p>
              <p className="text-sm text-green-600 flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4" />
                +12.3%
              </p>
            </div>
            <div className="p-2 bg-gradient-to-r from-green-400 to-green-600 rounded-lg">
              <DollarSign className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm">Active Users</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {animatedValues.users.toLocaleString()}
              </p>
              <p className="text-sm text-green-600 flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4" />
                +8.1%
              </p>
            </div>
            <div className="p-2 bg-gradient-to-r from-blue-400 to-blue-600 rounded-lg">
              <Users className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Orders</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {animatedValues.orders}
              </p>
              <p className="text-sm text-red-600 flex items-center gap-1 mt-2">
                <TrendingDown className="w-4 h-4" />
                -3.2%
              </p>
            </div>
            <div className="p-2 bg-gradient-to-r from-purple-400 to-purple-600 rounded-lg">
              <ShoppingCart className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-600 text-sm">Conversion Rate</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {animatedValues.conversion}%
              </p>
              <p className="text-sm text-green-600 flex items-center gap-1 mt-2">
                <TrendingUp className="w-4 h-4" />
                +1.4%
              </p>
            </div>
            <div className="p-2 bg-gradient-to-r from-orange-400 to-orange-600 rounded-lg">
              <Activity className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Weekly Performance</h3>
          <div className="h-64 flex items-end justify-between gap-2">
            {chartData.map((item, index) => (
              <div key={item.label} className="flex-1 flex flex-col items-center">
                <div className="w-full bg-gray-200 rounded-t-lg relative" style={{ height: `${item.value}%` }}>
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-indigo-500 to-purple-500 rounded-t-lg"
                    style={{
                      animation: `slideUp 0.5s ease-out ${index * 0.1}s both`,
                    }}
                  />
                </div>
                <span className="text-xs text-gray-600 mt-2">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Traffic Sources</h3>
          <div className="relative h-48 flex items-center justify-center">
            <div className="relative">
              {pieData.map((item, index) => {
                const angle = (item.value / 100) * 360
                const rotation = pieData.slice(0, index).reduce((acc, curr) => acc + (curr.value / 100) * 360, 0)
                return (
                  <div
                    key={item.label}
                    className={`absolute w-32 h-32 rounded-full bg-gradient-to-r ${item.color}`}
                    style={{
                      clipPath: `polygon(50% 50%, 50% 0%, ${50 + 50 * Math.cos((rotation - 90) * Math.PI / 180)}% ${50 + 50 * Math.sin((rotation - 90) * Math.PI / 180)}%, ${50 + 50 * Math.cos((rotation + angle - 90) * Math.PI / 180)}% ${50 + 50 * Math.sin((rotation + angle - 90) * Math.PI / 180)}%)`,
                    }}
                  />
                )
              })}
              <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
                <div className="text-center">
                  <p className="text-2xl font-bold text-gray-900">100%</p>
                  <p className="text-xs text-gray-600">Total</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-4 space-y-2">
            {pieData.map((item) => (
              <div key={item.label} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${item.color}`} />
                  <span className="text-sm text-gray-600">{item.label}</span>
                </div>
                <span className="text-sm font-medium text-gray-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideUp {
          from {
            transform: scaleY(0);
            transform-origin: bottom;
          }
          to {
            transform: scaleY(1);
            transform-origin: bottom;
          }
        }
      `}</style>
    </div>
  )
}