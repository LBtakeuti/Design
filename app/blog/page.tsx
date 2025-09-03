'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function BlogPage() {
  const blogPosts = [
    {
      id: '1',
      title: 'The Future of Web Design: Trends for 2024',
      excerpt: 'Explore the latest design trends shaping the web development landscape in 2024.',
      date: '2024-01-15',
      readTime: '5 min read',
      category: 'Design Trends',
    },
    {
      id: '2',
      title: 'Building Accessible Components with React',
      excerpt: 'Learn how to create inclusive UI components that work for everyone.',
      date: '2024-01-10',
      readTime: '8 min read',
      category: 'Accessibility',
    },
    {
      id: '3',
      title: 'Mastering Tailwind CSS: Advanced Techniques',
      excerpt: 'Deep dive into advanced Tailwind CSS features and optimization strategies.',
      date: '2024-01-05',
      readTime: '10 min read',
      category: 'CSS',
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog</h1>
          <p className="text-lg text-gray-600">
            Insights, tutorials, and updates from the design community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg border border-gray-200 p-6 mb-6 hover:border-gray-300 transition-colors"
              >
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium">
                    {post.category}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </span>
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-3">{post.title}</h2>
                <p className="text-gray-600 mb-4">{post.excerpt}</p>
                <Link
                  href={`/blog/${post.id}`}
                  className="inline-flex items-center gap-2 text-gray-900 hover:text-gray-700 font-medium"
                >
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.article>
            ))}
          </div>

          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24"
            >
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
              <div className="space-y-2">
                {['Design Trends', 'Accessibility', 'CSS', 'JavaScript', 'React'].map((category) => (
                  <button
                    key={category}
                    className="block w-full text-left px-3 py-2 text-gray-600 hover:bg-gray-50 rounded transition-colors"
                  >
                    {category}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}