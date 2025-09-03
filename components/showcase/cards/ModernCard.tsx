'use client'

import { motion } from 'framer-motion'
import { Heart, Share2, Bookmark } from 'lucide-react'
import { useState } from 'react'

export default function ModernCard() {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)

  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="w-full max-w-sm bg-white rounded-2xl shadow-xl overflow-hidden"
    >
      <div className="h-48 bg-gradient-to-br from-violet-500 to-purple-600 relative">
        <div className="absolute inset-0 bg-black/20" />
        <div className="absolute bottom-4 left-4 text-white">
          <h3 className="text-2xl font-bold">Modern Design</h3>
          <p className="text-white/80">Interactive Card Component</p>
        </div>
      </div>
      
      <div className="p-6">
        <p className="text-gray-600 mb-4">
          A beautiful card component with interactive elements and smooth animations. 
          Perfect for showcasing content with style.
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setLiked(!liked)}
              className={`p-2 rounded-lg transition-colors ${
                liked ? 'bg-red-50 text-red-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </motion.button>
            
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setSaved(!saved)}
              className={`p-2 rounded-lg transition-colors ${
                saved ? 'bg-blue-50 text-blue-500' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              <Bookmark className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
            </motion.button>
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white rounded-lg font-medium hover:shadow-lg transition-shadow"
          >
            View More
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}