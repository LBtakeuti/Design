'use client'

import { useState, useRef, useEffect } from 'react'
import { Play, Pause, SkipBack, SkipForward, Volume2, Heart, Shuffle, Repeat } from 'lucide-react'

interface Track {
  id: string
  title: string
  artist: string
  album: string
  duration: string
  cover: string
}

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(70)
  const [isLiked, setIsLiked] = useState(false)
  const [isShuffle, setIsShuffle] = useState(false)
  const [isRepeat, setIsRepeat] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)

  const currentTrack: Track = {
    id: '1',
    title: 'Midnight Dreams',
    artist: 'Aurora Wave',
    album: 'Ethereal Sounds',
    duration: '3:45',
    cover: 'from-purple-500 to-pink-500',
  }

  const playlist: Track[] = [
    currentTrack,
    { id: '2', title: 'Ocean Breeze', artist: 'Calm Waters', album: 'Nature Vibes', duration: '4:12', cover: 'from-blue-500 to-cyan-500' },
    { id: '3', title: 'City Lights', artist: 'Urban Echo', album: 'Metropolitan', duration: '3:28', cover: 'from-orange-500 to-red-500' },
    { id: '4', title: 'Forest Path', artist: 'Green Harmony', album: 'Natural Elements', duration: '5:01', cover: 'from-green-500 to-emerald-500' },
  ]

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentTime(prev => {
          if (prev >= 100) {
            setIsPlaying(false)
            return 0
          }
          return prev + 0.5
        })
      }, 100)
      return () => clearInterval(interval)
    }
  }, [isPlaying])

  useEffect(() => {
    if (progressRef.current) {
      const canvas = progressRef.current
      const ctx = canvas.getContext('2d')
      if (ctx) {
        canvas.width = canvas.offsetWidth
        canvas.height = 60
        
        ctx.clearRect(0, 0, canvas.width, canvas.height)
        
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0)
        gradient.addColorStop(0, '#6366f1')
        gradient.addColorStop(1, '#a855f7')
        
        for (let i = 0; i < 50; i++) {
          const x = (i / 50) * canvas.width
          const height = Math.random() * 40 + 10
          const opacity = isPlaying ? 0.8 : 0.3
          
          ctx.fillStyle = currentTime > (i / 50) * 100 ? gradient : `rgba(156, 163, 175, ${opacity})`
          ctx.fillRect(x, (60 - height) / 2, canvas.width / 60, height)
        }
      }
    }
  }, [currentTime, isPlaying])

  return (
    <div className="h-full bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white p-6 flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className={`w-48 h-48 rounded-lg bg-gradient-to-br ${currentTrack.cover} shadow-2xl mb-8 animate-pulse`} />
        
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-1">{currentTrack.title}</h2>
          <p className="text-gray-300">{currentTrack.artist}</p>
          <p className="text-gray-400 text-sm">{currentTrack.album}</p>
        </div>

        <canvas
          ref={progressRef}
          className="w-full max-w-md h-16 mb-4"
        />

        <div className="w-full max-w-md mb-6">
          <div className="flex justify-between text-xs text-gray-400">
            <span>{Math.floor(currentTime * 2.25 / 60)}:{Math.floor(currentTime * 2.25 % 60).toString().padStart(2, '0')}</span>
            <span>{currentTrack.duration}</span>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => setIsShuffle(!isShuffle)}
            className={`p-2 rounded-full transition-colors ${isShuffle ? 'text-purple-400' : 'text-gray-400 hover:text-white'}`}
          >
            <Shuffle className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <SkipBack className="w-6 h-6" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-4 bg-white text-black rounded-full hover:scale-105 transition-transform"
          >
            {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
          </button>
          <button className="p-2 text-gray-400 hover:text-white transition-colors">
            <SkipForward className="w-6 h-6" />
          </button>
          <button
            onClick={() => setIsRepeat(!isRepeat)}
            className={`p-2 rounded-full transition-colors ${isRepeat ? 'text-purple-400' : 'text-gray-400 hover:text-white'}`}
          >
            <Repeat className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-6 w-full max-w-md">
          <button
            onClick={() => setIsLiked(!isLiked)}
            className={`transition-colors ${isLiked ? 'text-red-500' : 'text-gray-400 hover:text-white'}`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? 'fill-current' : ''}`} />
          </button>
          <div className="flex items-center gap-2 flex-1">
            <Volume2 className="w-5 h-5 text-gray-400" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="flex-1 accent-purple-500"
            />
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 pt-4">
        <h3 className="text-sm font-semibold mb-3">Up Next</h3>
        <div className="space-y-2">
          {playlist.slice(1, 4).map((track) => (
            <div key={track.id} className="flex items-center gap-3 p-2 rounded hover:bg-white/10 transition-colors cursor-pointer">
              <div className={`w-10 h-10 rounded bg-gradient-to-br ${track.cover}`} />
              <div className="flex-1">
                <p className="text-sm font-medium">{track.title}</p>
                <p className="text-xs text-gray-400">{track.artist}</p>
              </div>
              <span className="text-xs text-gray-400">{track.duration}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}