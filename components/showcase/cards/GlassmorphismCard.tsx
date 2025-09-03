'use client'

import { motion } from 'framer-motion'
import { Sparkles, ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

export default function GlassmorphismCard() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div className="relative w-full max-w-md p-8">
      {/* 背景のグラデーション */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-72 h-72 bg-purple-500 rounded-full filter blur-3xl opacity-30 animate-pulse" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-pink-500 rounded-full filter blur-3xl opacity-30 animate-pulse animation-delay-200" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse animation-delay-400" />
      </div>

      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ scale: 1.02, rotateY: 5 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative"
      >
        {/* Glassmorphism カード */}
        <div className="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20 shadow-2xl overflow-hidden">
          {/* 光の反射エフェクト */}
          <motion.div
            animate={{
              x: isHovered ? '100%' : '-100%',
            }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12"
          />

          {/* アイコン */}
          <div className="relative mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-purple-400/40 to-pink-400/40 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>

          {/* コンテンツ */}
          <h3 className="text-2xl font-bold text-white mb-3">
            Glassmorphism Effect
          </h3>
          <p className="text-white/80 mb-6 leading-relaxed">
            美しいガラスモーフィズムエフェクトを実現。
            背景のぼかし効果と透明感のある境界線で、
            洗練されたモダンなデザインを演出します。
          </p>

          {/* タグ */}
          <div className="flex flex-wrap gap-2 mb-6">
            {['Modern', 'Blur', 'Transparent'].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white/90 border border-white/20"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTA ボタン */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative group w-full py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-sm rounded-xl border border-white/30 text-white font-medium overflow-hidden transition-all hover:border-white/50"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Explore Design
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-purple-500/30 to-pink-500/30"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}