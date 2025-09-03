'use client'

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import DesignCard from '@/components/gallery/DesignCard'
import FilterBar from '@/components/gallery/FilterBar'
import { mockDesigns, categories, tags, languages } from '@/data/mockData'

export default function ComponentsPage() {
  const [filters, setFilters] = useState({
    category: 'Components',
    tags: [] as string[],
    language: '',
    sortBy: 'latest' as 'latest' | 'popular' | 'trending',
  })

  const componentDesigns = useMemo(() => {
    let filtered = mockDesigns.filter(design => design.category === 'Components')

    if (filters.tags.length > 0) {
      filtered = filtered.filter((design) =>
        filters.tags.some((tag) => design.tags.includes(tag))
      )
    }

    if (filters.language) {
      filtered = filtered.filter((design) => design.language === filters.language)
    }

    switch (filters.sortBy) {
      case 'popular':
        filtered.sort((a, b) => b.views - a.views)
        break
      case 'trending':
        filtered.sort((a, b) => b.likes - a.likes)
        break
      case 'latest':
      default:
        filtered.sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())
        break
    }

    return filtered
  }, [filters])

  return (
    <div className="min-h-screen bg-gray-50">
      <FilterBar
        categories={categories}
        tags={tags}
        languages={languages}
        onFilterChange={setFilters}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold text-gray-900 mb-2"
          >
            Components
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-gray-600"
          >
            Reusable UI components for modern web applications
          </motion.p>
        </div>

        {componentDesigns.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-500 text-lg">
              No components found matching your filters.
            </p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {componentDesigns.map((design, index) => (
              <DesignCard key={design.id} design={design} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}