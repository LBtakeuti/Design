'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'

export default function GradientWave() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const rect = e.currentTarget?.getBoundingClientRect()
      if (rect) {
        setMousePosition({
          x: (e.clientX - rect.left) / rect.width,
          y: (e.clientY - rect.top) / rect.height,
        })
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="relative w-full h-[600px] overflow-hidden rounded-2xl">
      {/* アニメーションする背景グラデーション */}
      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'linear-gradient(45deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #fda085 100%)',
            'linear-gradient(45deg, #fa709a 0%, #fee140 25%, #30cfd0 50%, #330867 75%, #667eea 100%)',
            'linear-gradient(45deg, #a8edea 0%, #fed6e3 25%, #ffecd2 50%, #fcb69f 75%, #ff9a9e 100%)',
            'linear-gradient(45deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #f5576c 75%, #fda085 100%)',
          ]
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* 波のSVGパス */}
      <svg 
        className="absolute inset-0 w-full h-full" 
        preserveAspectRatio="none"
        viewBox="0 0 1200 600"
      >
        <motion.path
          d="M0,300 Q300,200 600,300 T1200,300 L1200,600 L0,600 Z"
          fill="url(#wave-gradient)"
          animate={{
            d: [
              "M0,300 Q300,200 600,300 T1200,300 L1200,600 L0,600 Z",
              "M0,250 Q300,350 600,250 T1200,250 L1200,600 L0,600 Z",
              "M0,350 Q300,250 600,350 T1200,350 L1200,600 L0,600 Z",
              "M0,300 Q300,200 600,300 T1200,300 L1200,600 L0,600 Z",
            ]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <defs>
          <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <motion.stop
              offset="0%"
              animate={{
                stopColor: ['#06b6d4', '#3b82f6', '#8b5cf6', '#06b6d4']
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.stop
              offset="100%"
              animate={{
                stopColor: ['#8b5cf6', '#ec4899', '#06b6d4', '#8b5cf6']
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </linearGradient>
        </defs>
      </svg>

      {/* オーバーレイウェーブ */}
      <svg 
        className="absolute inset-0 w-full h-full opacity-50" 
        preserveAspectRatio="none"
        viewBox="0 0 1200 600"
      >
        <motion.path
          d="M0,400 Q300,300 600,400 T1200,400 L1200,600 L0,600 Z"
          fill="url(#wave-gradient-2)"
          animate={{
            d: [
              "M0,400 Q300,300 600,400 T1200,400 L1200,600 L0,600 Z",
              "M0,350 Q300,450 600,350 T1200,350 L1200,600 L0,600 Z",
              "M0,450 Q300,350 600,450 T1200,450 L1200,600 L0,600 Z",
              "M0,400 Q300,300 600,400 T1200,400 L1200,600 L0,600 Z",
            ]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <defs>
          <linearGradient id="wave-gradient-2" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#f97316" stopOpacity="0.8" />
          </linearGradient>
        </defs>
      </svg>

      {/* インタラクティブ要素 */}
      <motion.div
        className="absolute w-32 h-32 rounded-full bg-white/20 backdrop-blur-xl"
        animate={{
          x: mousePosition.x * 100 - 50,
          y: mousePosition.y * 100 - 50,
        }}
        transition={{
          type: "spring",
          damping: 30,
          stiffness: 200
        }}
      />
    </div>
  )
}