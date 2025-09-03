'use client'

import { motion } from 'framer-motion'
import { Users, Target, Sparkles } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-8">About Design Showcase</h1>
          
          <div className="prose prose-lg text-gray-600 mb-12">
            <p>
              Design Showcase is a curated collection of premium design components, templates, and resources
              for modern web development. We believe in the power of good design to transform digital experiences.
            </p>
            <p>
              Our platform brings together the best design patterns, UI components, and templates from various
              frameworks and languages, making it easy for developers and designers to find inspiration and
              accelerate their projects.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-lg border border-gray-200 p-6"
            >
              <Users className="w-8 h-8 text-gray-700 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Community Driven</h3>
              <p className="text-gray-600">
                Built by designers and developers, for the community.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-lg border border-gray-200 p-6"
            >
              <Target className="w-8 h-8 text-gray-700 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Quality First</h3>
              <p className="text-gray-600">
                Every design is carefully curated for quality and usability.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-lg border border-gray-200 p-6"
            >
              <Sparkles className="w-8 h-8 text-gray-700 mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Always Fresh</h3>
              <p className="text-gray-600">
                Regularly updated with the latest design trends and patterns.
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}