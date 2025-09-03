'use client'

import { useState, useEffect } from 'react'
import { Cloud, CloudRain, Sun, Wind, Droplets, Eye, Thermometer, CloudSnow } from 'lucide-react'

interface WeatherData {
  temp: number
  condition: string
  humidity: number
  windSpeed: number
  visibility: number
  feelsLike: number
  icon: React.ReactNode
}

interface ForecastDay {
  day: string
  high: number
  low: number
  condition: string
  icon: React.ReactNode
}

export default function WeatherApp() {
  const [currentWeather, setCurrentWeather] = useState<WeatherData>({
    temp: 22,
    condition: 'Partly Cloudy',
    humidity: 65,
    windSpeed: 12,
    visibility: 10,
    feelsLike: 24,
    icon: <Cloud className="w-16 h-16" />,
  })

  const [selectedCity, setSelectedCity] = useState('Tokyo')
  const [unit, setUnit] = useState<'C' | 'F'>('C')

  const cities = ['Tokyo', 'New York', 'London', 'Paris', 'Sydney']

  const forecast: ForecastDay[] = [
    { day: 'Mon', high: 24, low: 18, condition: 'Sunny', icon: <Sun className="w-8 h-8" /> },
    { day: 'Tue', high: 22, low: 16, condition: 'Cloudy', icon: <Cloud className="w-8 h-8" /> },
    { day: 'Wed', high: 20, low: 15, condition: 'Rainy', icon: <CloudRain className="w-8 h-8" /> },
    { day: 'Thu', high: 23, low: 17, condition: 'Partly Cloudy', icon: <Cloud className="w-8 h-8" /> },
    { day: 'Fri', high: 25, low: 19, condition: 'Sunny', icon: <Sun className="w-8 h-8" /> },
  ]

  const getBackgroundGradient = () => {
    const hour = new Date().getHours()
    if (hour >= 6 && hour < 12) return 'from-blue-400 via-blue-300 to-yellow-200'
    if (hour >= 12 && hour < 18) return 'from-blue-500 via-blue-400 to-cyan-300'
    if (hour >= 18 && hour < 21) return 'from-orange-400 via-pink-400 to-purple-500'
    return 'from-indigo-900 via-purple-900 to-blue-900'
  }

  const convertTemp = (temp: number) => {
    if (unit === 'F') return Math.round((temp * 9/5) + 32)
    return temp
  }

  useEffect(() => {
    const weatherConditions = [
      { condition: 'Sunny', icon: <Sun className="w-16 h-16" />, temp: 28, humidity: 45 },
      { condition: 'Partly Cloudy', icon: <Cloud className="w-16 h-16" />, temp: 22, humidity: 65 },
      { condition: 'Rainy', icon: <CloudRain className="w-16 h-16" />, temp: 18, humidity: 85 },
      { condition: 'Snowy', icon: <CloudSnow className="w-16 h-16" />, temp: -2, humidity: 75 },
    ]

    const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)]
    
    setCurrentWeather({
      ...currentWeather,
      ...randomWeather,
      windSpeed: Math.floor(Math.random() * 20) + 5,
      visibility: Math.floor(Math.random() * 5) + 8,
      feelsLike: randomWeather.temp + Math.floor(Math.random() * 4) - 2,
    })
  }, [selectedCity])

  return (
    <div className={`h-full bg-gradient-to-br ${getBackgroundGradient()} p-6 text-white overflow-y-auto`}>
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-lg text-white border border-white/30 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            {cities.map(city => (
              <option key={city} value={city} className="text-gray-900">{city}</option>
            ))}
          </select>
          
          <div className="flex gap-2">
            <button
              onClick={() => setUnit('C')}
              className={`px-3 py-1 rounded-lg transition-all ${
                unit === 'C' ? 'bg-white/30' : 'bg-white/10'
              } hover:bg-white/20`}
            >
              °C
            </button>
            <button
              onClick={() => setUnit('F')}
              className={`px-3 py-1 rounded-lg transition-all ${
                unit === 'F' ? 'bg-white/30' : 'bg-white/10'
              } hover:bg-white/20`}
            >
              °F
            </button>
          </div>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2">{selectedCity}</h1>
          <p className="text-white/80">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 mb-8">
          <div className="flex items-center justify-center mb-6">
            <div className="animate-pulse">
              {currentWeather.icon}
            </div>
          </div>
          
          <div className="text-center mb-6">
            <div className="text-6xl font-bold mb-2">
              {convertTemp(currentWeather.temp)}°
            </div>
            <p className="text-xl">{currentWeather.condition}</p>
            <p className="text-white/70">Feels like {convertTemp(currentWeather.feelsLike)}°</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/10 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Droplets className="w-4 h-4" />
                <span className="text-sm">Humidity</span>
              </div>
              <p className="text-2xl font-semibold">{currentWeather.humidity}%</p>
            </div>
            
            <div className="bg-white/10 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Wind className="w-4 h-4" />
                <span className="text-sm">Wind Speed</span>
              </div>
              <p className="text-2xl font-semibold">{currentWeather.windSpeed} km/h</p>
            </div>
            
            <div className="bg-white/10 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Eye className="w-4 h-4" />
                <span className="text-sm">Visibility</span>
              </div>
              <p className="text-2xl font-semibold">{currentWeather.visibility} km</p>
            </div>
            
            <div className="bg-white/10 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Thermometer className="w-4 h-4" />
                <span className="text-sm">Feels Like</span>
              </div>
              <p className="text-2xl font-semibold">{convertTemp(currentWeather.feelsLike)}°</p>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md rounded-3xl p-6">
          <h2 className="text-xl font-semibold mb-4">5-Day Forecast</h2>
          <div className="grid grid-cols-5 gap-2">
            {forecast.map((day) => (
              <div key={day.day} className="text-center">
                <p className="text-sm mb-2">{day.day}</p>
                <div className="flex justify-center mb-2">
                  {day.icon}
                </div>
                <p className="text-lg font-semibold">{convertTemp(day.high)}°</p>
                <p className="text-sm text-white/70">{convertTemp(day.low)}°</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}