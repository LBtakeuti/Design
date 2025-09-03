'use client'

import { motion } from 'framer-motion'
import { BookOpen, Code2, Zap, Shield } from 'lucide-react'

export default function DocumentationPage() {
  const sections = [
    {
      title: 'Getting Started',
      icon: BookOpen,
      items: ['Installation', 'Quick Start', 'Project Structure', 'Configuration'],
    },
    {
      title: 'Components',
      icon: Code2,
      items: ['Button', 'Card', 'Modal', 'Form Controls', 'Navigation'],
    },
    {
      title: 'Advanced',
      icon: Zap,
      items: ['Custom Themes', 'Animations', 'Performance', 'SEO'],
    },
    {
      title: 'Best Practices',
      icon: Shield,
      items: ['Accessibility', 'Security', 'Testing', 'Deployment'],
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Documentation</h1>
          <p className="text-lg text-gray-600">
            Everything you need to know about using our design resources
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <nav className="sticky top-24 space-y-1">
              {sections.map((section) => (
                <div key={section.title} className="mb-4">
                  <h3 className="font-semibold text-gray-900 mb-2">{section.title}</h3>
                  <ul className="space-y-1">
                    {section.items.map((item) => (
                      <li key={item}>
                        <a
                          href="#"
                          className="block px-3 py-1 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded transition-colors"
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-3">
            {sections.map((section, index) => {
              const Icon = section.icon
              return (
                <motion.section
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-lg border border-gray-200 p-8 mb-6"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <Icon className="w-6 h-6 text-gray-700" />
                    <h2 className="text-2xl font-bold text-gray-900">{section.title}</h2>
                  </div>
                  <div className="prose prose-gray max-w-none">
                    <p className="text-gray-600">
                      This section covers {section.title.toLowerCase()} topics including{' '}
                      {section.items.join(', ').toLowerCase()}. Each topic provides detailed
                      information and examples to help you get started quickly.
                    </p>
                    <div className="mt-4 space-y-2">
                      {section.items.map((item) => (
                        <div key={item} className="border-l-2 border-gray-200 pl-4">
                          <h4 className="font-medium text-gray-900">{item}</h4>
                          <p className="text-sm text-gray-600 mt-1">
                            Documentation for {item} will be available soon.
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.section>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}