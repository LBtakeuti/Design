'use client'

import { motion } from 'framer-motion'
import { Eye, MessageSquare, Heart } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Design } from '@/types/design'

interface DesignCardProps {
  design: Design
  index: number
}

export default function DesignCard({ design, index }: DesignCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="group"
    >
      <Link href={`/design/${design.id}`} className="block">
        {/* カード画像 */}
        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-gray-100 mb-3">
          <Image
            src={design.thumbnail}
            alt={design.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          
          {/* ホバー時のオーバーレイ */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          
          {/* 左上のビデオアイコン（オプション） */}
          <div className="absolute top-3 left-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="w-8 h-8 bg-black/50 backdrop-blur-sm rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
          
          {/* 価格または購入済みバッジ */}
          {design.price && (
            <div className="absolute top-3 right-3">
              {design.isPurchased ? (
                <div className="bg-green-500 text-white text-xs px-2 py-1 rounded-lg font-medium">
                  購入済み
                </div>
              ) : (
                <div className="bg-black/70 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-lg font-medium">
                  ¥{design.price}
                </div>
              )}
            </div>
          )}
        </div>

        {/* カード情報 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* 作者アバター */}
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-pink-400" />
            
            {/* タイトル */}
            <h3 className="font-medium text-gray-900 text-sm">
              {design.title}
            </h3>
          </div>

          {/* 統計情報 */}
          <div className="flex items-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {design.views > 1000 ? `${(design.views / 1000).toFixed(1)}k` : design.views}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="w-3.5 h-3.5" />
              {design.likes}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}