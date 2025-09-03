'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { 
  ArrowLeft, 
  Heart, 
  Eye, 
  Code2, 
  Copy, 
  Check,
  ExternalLink,
  Download
} from 'lucide-react'
import { mockDesigns } from '@/data/mockData'
import { cn } from '@/lib/utils'
import LivePreviewModal from '@/components/demo/LivePreviewModal'
import { useUser } from '@/contexts/UserContext'

export default function DesignDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { isPurchased, isLiked, toggleLike, addPurchase } = useUser()
  const [copied, setCopied] = useState(false)
  const [selectedImage, setSelectedImage] = useState(0)
  const [isPreviewOpen, setIsPreviewOpen] = useState(false)
  const [showPurchaseModal, setShowPurchaseModal] = useState(false)

  const design = mockDesigns.find((d) => d.id === params.id)
  const designId = params.id as string
  const purchased = isPurchased(designId)
  const liked = isLiked(designId)

  if (!design) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Design not found</h1>
          <Link href="/" className="text-blue-600 hover:underline">
            Return to gallery
          </Link>
        </div>
      </div>
    )
  }

  const handleCopyCode = () => {
    if (design.codeSnippet) {
      navigator.clipboard.writeText('// Code snippet would be here')
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const images = design.images || [design.thumbnail, design.thumbnail, design.thumbnail]

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Gallery
        </motion.button>

        <div className="grid lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="aspect-[4/3] relative overflow-hidden rounded-lg bg-gray-100">
              <Image
                src={images[selectedImage]}
                alt={design.title}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={cn(
                      "aspect-[4/3] relative overflow-hidden rounded-lg bg-gray-100 border-2 transition-all",
                      selectedImage === index
                        ? "border-gray-900"
                        : "border-transparent hover:border-gray-400"
                    )}
                  >
                    <Image
                      src={img}
                      alt={`${design.title} ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 25vw, 12.5vw"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <div className="flex items-start justify-between mb-4">
                <h1 className="text-3xl font-bold text-gray-900">{design.title}</h1>
                <button
                  onClick={() => toggleLike(designId)}
                  className={cn(
                    "p-2 rounded-lg transition-colors",
                    liked
                      ? "bg-red-50 text-red-600"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  )}
                >
                  <Heart className={cn("w-5 h-5", liked && "fill-current")} />
                </button>
              </div>

              <p className="text-gray-600 mb-4">{design.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {design.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 bg-white rounded-lg border border-gray-200">
                <div>
                  <span className="text-sm text-gray-500">Category</span>
                  <p className="font-medium text-gray-900">{design.category}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Language</span>
                  <p className="font-medium text-gray-900">{design.language}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Framework</span>
                  <p className="font-medium text-gray-900">{design.framework}</p>
                </div>
                <div>
                  <span className="text-sm text-gray-500">Stats</span>
                  <div className="flex items-center gap-3 text-sm">
                    <span className="flex items-center gap-1">
                      <Eye className="w-4 h-4" />
                      {design.views.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {design.likes.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {purchased && design.codeSnippet && (
                <button
                  onClick={handleCopyCode}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-5 h-5" />
                      Code Copied!
                    </>
                  ) : (
                    <>
                      <Code2 className="w-5 h-5" />
                      View Prompt
                    </>
                  )}
                </button>
              )}

              {purchased && (
                <button className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Download className="w-5 h-5" />
                  Download Assets
                </button>
              )}

              {purchased ? (
                <button 
                  onClick={() => setIsPreviewOpen(true)}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-white text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <ExternalLink className="w-5 h-5" />
                  Live Preview
                </button>
              ) : (
                <button 
                  onClick={() => setShowPurchaseModal(true)}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all"
                >
                  <span className="text-lg">¥{design.price}</span>
                  <span className="text-sm">購入して閲覧</span>
                </button>
              )}
            </div>

            {purchased && design.codeSnippet && (
              <div className="p-4 bg-gray-900 text-gray-100 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-400">Prompt Preview</span>
                  <button
                    onClick={handleCopyCode}
                    className="p-1 hover:bg-gray-800 rounded transition-colors"
                  >
                    {copied ? (
                      <Check className="w-4 h-4 text-green-400" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
                <pre className="text-sm overflow-x-auto">
                  <code>{`// TODO: Prompt Hub APIと連携後、実際のプロンプトが表示されます
// This will be fetched from Prompt Hub API

"Create an interactive particle animation system with the following features:
- Particles that respond to mouse movement
- Click to generate new particles
- Smooth color transitions
- Connection lines between nearby particles
- Performance optimized for 60fps"

// Framework: Canvas API
// Language: JavaScript
// Animation: RequestAnimationFrame`}</code>
                </pre>
              </div>
            )}
          </motion.div>
        </div>

      </div>

      <LivePreviewModal
        isOpen={isPreviewOpen}
        onClose={() => setIsPreviewOpen(false)}
        designId={design.id}
        title={design.title}
      />

      {/* 購入モーダル */}
      {showPurchaseModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-6 max-w-md w-full"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">デザインを購入</h2>
            <div className="mb-6">
              <p className="text-gray-600 mb-4">
                このデザインのLive Previewとプロンプトを閲覧するには購入が必要です。
              </p>
              <div className="bg-gray-50 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">{design.title}</h3>
                <p className="text-sm text-gray-600 mb-3">{design.description}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-gray-900">¥{design.price}</span>
                  <span className="text-sm text-gray-500">税込</span>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPurchaseModal(false)}
                className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
              >
                キャンセル
              </button>
              <button
                onClick={() => {
                  // TODO: 実際の決済処理
                  addPurchase(designId)
                  setShowPurchaseModal(false)
                  alert('購入が完了しました！')
                }}
                className="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all"
              >
                購入する
              </button>
            </div>
            <p className="text-xs text-gray-500 text-center mt-4">
              決済は安全に処理されます
            </p>
          </motion.div>
        </div>
      )}
    </div>
  )
}