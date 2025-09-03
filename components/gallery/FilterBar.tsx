'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter, X, ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FilterBarProps {
  categories: string[]
  tags: string[]
  languages: string[]
  onFilterChange: (filters: any) => void
}

export default function FilterBar({
  categories,
  tags,
  languages,
  onFilterChange,
}: FilterBarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [selectedFilters, setSelectedFilters] = useState({
    category: '',
    tags: [] as string[],
    language: '',
    sortBy: 'latest' as 'latest' | 'popular' | 'trending',
  })

  const handleFilterChange = (type: string, value: any) => {
    const newFilters = { ...selectedFilters, [type]: value }
    setSelectedFilters(newFilters)
    onFilterChange(newFilters)
  }

  const clearFilters = () => {
    const resetFilters = {
      category: '',
      tags: [],
      language: '',
      sortBy: 'latest' as const,
    }
    setSelectedFilters(resetFilters)
    onFilterChange(resetFilters)
  }

  const activeFilterCount = 
    (selectedFilters.category ? 1 : 0) +
    selectedFilters.tags.length +
    (selectedFilters.language ? 1 : 0)

  return (
    <div className="sticky top-16 z-40 bg-white border-b border-gray-200">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-lg border transition-colors",
                isOpen
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
              )}
            >
              <Filter className="w-4 h-4" />
              <span className="font-medium">Filters</span>
              {activeFilterCount > 0 && (
                <span className="ml-1 px-2 py-0.5 bg-white text-gray-900 text-xs rounded-full">
                  {activeFilterCount}
                </span>
              )}
            </button>

            <select
              value={selectedFilters.sortBy}
              onChange={(e) => handleFilterChange('sortBy', e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900"
            >
              <option value="latest">Latest</option>
              <option value="popular">Most Popular</option>
              <option value="trending">Trending</option>
            </select>
          </div>

          {activeFilterCount > 0 && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-900"
            >
              <X className="w-4 h-4" />
              Clear all
            </button>
          )}
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pt-4 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((category) => (
                      <button
                        key={category}
                        onClick={() =>
                          handleFilterChange(
                            'category',
                            selectedFilters.category === category ? '' : category
                          )
                        }
                        className={cn(
                          "px-3 py-1 rounded-full text-sm font-medium transition-colors",
                          selectedFilters.category === category
                            ? "bg-gray-900 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        )}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Language
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((language) => (
                      <button
                        key={language}
                        onClick={() =>
                          handleFilterChange(
                            'language',
                            selectedFilters.language === language ? '' : language
                          )
                        }
                        className={cn(
                          "px-3 py-1 rounded-full text-sm font-medium transition-colors",
                          selectedFilters.language === language
                            ? "bg-gray-900 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        )}
                      >
                        {language}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Tags
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => {
                          const newTags = selectedFilters.tags.includes(tag)
                            ? selectedFilters.tags.filter((t) => t !== tag)
                            : [...selectedFilters.tags, tag]
                          handleFilterChange('tags', newTags)
                        }}
                        className={cn(
                          "px-3 py-1 rounded-full text-sm font-medium transition-colors",
                          selectedFilters.tags.includes(tag)
                            ? "bg-gray-900 text-white"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        )}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}