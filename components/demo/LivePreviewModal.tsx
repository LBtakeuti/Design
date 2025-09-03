'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { X, Maximize2, Minimize2 } from 'lucide-react'
import { useState, useMemo } from 'react'
import { cn } from '@/lib/utils'
import { loadComponent, designComponentMap } from '@/lib/componentRegistry'

interface LivePreviewModalProps {
  isOpen: boolean
  onClose: () => void
  designId: string
  title: string
}

export default function LivePreviewModal({ isOpen, onClose, designId, title }: LivePreviewModalProps) {
  const [isFullscreen, setIsFullscreen] = useState(false)

  // 実際のコンポーネントを動的に読み込む
  const ActualComponent = useMemo(() => {
    const componentKey = designComponentMap[designId]
    if (componentKey) {
      return loadComponent(componentKey)
    }
    return null
  }, [designId])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          />
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={cn(
                "relative bg-white rounded-xl shadow-2xl overflow-hidden",
                isFullscreen
                  ? "w-full h-full"
                  : "w-full max-w-5xl h-[80vh]"
              )}
            >
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">{title} - Live Preview</h3>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsFullscreen(!isFullscreen)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
                </button>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="h-[calc(100%-4rem)] overflow-auto p-8 bg-gradient-to-br from-gray-50 to-white">
              <div className="min-h-full flex items-center justify-center">
                {ActualComponent ? (
                  <ActualComponent />
                ) : (
                  <DefaultDemo />
                )}
              </div>
            </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

// Glassmorphismカードのデモ
function GlassmorphismDemo() {
  return (
    <div className="relative w-full max-w-md">
      <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-violet-600 rounded-3xl blur-3xl opacity-30" />
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 shadow-2xl"
      >
        <div className="w-16 h-16 bg-gradient-to-br from-white/40 to-white/10 rounded-xl mb-4" />
        <h3 className="text-2xl font-bold text-white mb-2">Glassmorphism Card</h3>
        <p className="text-white/80 mb-6">
          This is an interactive glassmorphism card with beautiful blur effects and gradients.
          Hover and click to see the animations!
        </p>
        <div className="flex gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg border border-white/30 hover:bg-white/30 transition-colors"
          >
            Action
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-2 bg-gradient-to-r from-pink-500 to-violet-600 text-white rounded-lg hover:shadow-lg transition-shadow"
          >
            Primary
          </motion.button>
        </div>
      </motion.div>
    </div>
  )
}

// Neumorphismボタンのデモ
function NeumorphismButtonDemo() {
  const [activeButton, setActiveButton] = useState<string | null>(null)

  return (
    <div className="bg-gray-200 p-12 rounded-2xl">
      <div className="grid grid-cols-3 gap-6">
        {['Button 1', 'Button 2', 'Button 3', 'Icon', 'Toggle', 'Action'].map((label) => (
          <motion.button
            key={label}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveButton(label)}
            className={cn(
              "px-8 py-4 rounded-xl font-medium transition-all duration-200",
              activeButton === label
                ? "bg-gray-200 shadow-inner text-blue-600"
                : "bg-gray-200 shadow-[8px_8px_16px_#bebebe,-8px_-8px_16px_#ffffff] hover:shadow-[12px_12px_20px_#bebebe,-12px_-12px_20px_#ffffff] text-gray-700"
            )}
          >
            {label}
          </motion.button>
        ))}
      </div>
      <p className="text-center mt-8 text-gray-600">
        Click the buttons to see the neumorphism effect!
      </p>
    </div>
  )
}

// ダークモードトグルのデモ
function DarkModeToggleDemo() {
  const [isDark, setIsDark] = useState(false)

  return (
    <div className={cn(
      "w-full max-w-2xl p-12 rounded-2xl transition-colors duration-500",
      isDark ? "bg-gray-900" : "bg-gray-100"
    )}>
      <div className="flex flex-col items-center gap-8">
        <motion.button
          onClick={() => setIsDark(!isDark)}
          className={cn(
            "relative w-20 h-10 rounded-full p-1 transition-colors duration-300",
            isDark ? "bg-blue-600" : "bg-gray-300"
          )}
        >
          <motion.div
            animate={{ x: isDark ? 40 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="w-8 h-8 bg-white rounded-full shadow-lg"
          />
        </motion.button>
        
        <div className={cn(
          "text-center space-y-4 transition-colors duration-500",
          isDark ? "text-white" : "text-gray-900"
        )}>
          <h3 className="text-2xl font-bold">
            {isDark ? "Dark Mode Active" : "Light Mode Active"}
          </h3>
          <p className="text-lg opacity-80">
            Click the toggle to switch between light and dark modes
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 w-full">
          <div className={cn(
            "p-6 rounded-lg transition-colors duration-500",
            isDark ? "bg-gray-800 text-gray-300" : "bg-white text-gray-700"
          )}>
            <h4 className="font-semibold mb-2">Card Example</h4>
            <p className="text-sm opacity-80">This card responds to theme changes</p>
          </div>
          <div className={cn(
            "p-6 rounded-lg transition-colors duration-500",
            isDark ? "bg-gray-800 text-gray-300" : "bg-white text-gray-700"
          )}>
            <h4 className="font-semibold mb-2">Another Card</h4>
            <p className="text-sm opacity-80">Smooth transition between themes</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// デフォルトのデモ
function DefaultDemo() {
  return (
    <div className="text-center space-y-4">
      <div className="w-64 h-64 bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl mx-auto animate-pulse" />
      <h3 className="text-xl font-semibold text-gray-900">Interactive Demo</h3>
      <p className="text-gray-600">
        Live preview for this component is coming soon!
      </p>
    </div>
  )
}