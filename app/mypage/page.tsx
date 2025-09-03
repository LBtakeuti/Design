'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { User, Package, Heart, Settings, CreditCard, LogOut } from 'lucide-react'
import DesignCard from '@/components/gallery/DesignCard'
import { mockDesigns } from '@/data/mockData'
import { useUser } from '@/contexts/UserContext'
import Image from 'next/image'

export default function MyPage() {
  const { purchasedDesigns, likedDesigns } = useUser()
  const [activeTab, setActiveTab] = useState<'purchased' | 'liked'>('purchased')

  // 購入済みデザインの取得
  const purchasedDesignList = mockDesigns.filter(design => 
    purchasedDesigns.includes(design.id)
  )

  // いいねしたデザインの取得
  const likedDesignList = mockDesigns.filter(design => 
    likedDesigns.includes(design.id)
  )

  const displayDesigns = activeTab === 'purchased' ? purchasedDesignList : likedDesignList

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* サイドバー */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6">
              {/* プロフィール */}
              <div className="text-center mb-6">
                <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400 flex items-center justify-center">
                  <User className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">ゲストユーザー</h2>
                <p className="text-sm text-gray-500 mt-1">guest@example.com</p>
              </div>

              {/* ナビゲーション */}
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab('purchased')}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    activeTab === 'purchased' 
                      ? 'bg-indigo-50 text-indigo-600' 
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <Package className="w-5 h-5" />
                  <span>購入済みデザイン</span>
                  <span className="ml-auto text-sm bg-gray-100 px-2 py-0.5 rounded-full">
                    {purchasedDesignList.length}
                  </span>
                </button>

                <button
                  onClick={() => setActiveTab('liked')}
                  className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                    activeTab === 'liked' 
                      ? 'bg-indigo-50 text-indigo-600' 
                      : 'hover:bg-gray-50 text-gray-700'
                  }`}
                >
                  <Heart className="w-5 h-5" />
                  <span>いいねしたデザイン</span>
                  <span className="ml-auto text-sm bg-gray-100 px-2 py-0.5 rounded-full">
                    {likedDesignList.length}
                  </span>
                </button>

                <hr className="my-4" />

                <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors">
                  <CreditCard className="w-5 h-5" />
                  <span>支払い方法</span>
                </button>

                <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-50 text-gray-700 transition-colors">
                  <Settings className="w-5 h-5" />
                  <span>設定</span>
                </button>

                <button className="w-full flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-gray-50 text-red-600 transition-colors">
                  <LogOut className="w-5 h-5" />
                  <span>ログアウト</span>
                </button>
              </nav>
            </div>

            {/* 統計 */}
            <div className="bg-white rounded-xl shadow-sm p-6 mt-4">
              <h3 className="font-semibold text-gray-900 mb-4">統計</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">総購入数</span>
                  <span className="font-medium text-gray-900">{purchasedDesignList.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">総支出</span>
                  <span className="font-medium text-gray-900">¥{purchasedDesignList.length * 300}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">いいね数</span>
                  <span className="font-medium text-gray-900">{likedDesignList.length}</span>
                </div>
              </div>
            </div>
          </div>

          {/* メインコンテンツ */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <motion.h1
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-2xl font-bold text-gray-900"
              >
                {activeTab === 'purchased' ? '購入済みデザイン' : 'いいねしたデザイン'}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-gray-600 mt-2"
              >
                {activeTab === 'purchased' 
                  ? 'あなたが購入したデザインの一覧です。いつでもアクセスできます。'
                  : 'いいねしたデザインの一覧です。気になるデザインを保存しておけます。'
                }
              </motion.p>
            </div>

            {displayDesigns.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white rounded-xl shadow-sm p-12 text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                  {activeTab === 'purchased' ? (
                    <Package className="w-8 h-8 text-gray-400" />
                  ) : (
                    <Heart className="w-8 h-8 text-gray-400" />
                  )}
                </div>
                <p className="text-gray-500">
                  {activeTab === 'purchased' 
                    ? 'まだデザインを購入していません'
                    : 'まだデザインにいいねしていません'
                  }
                </p>
                <a
                  href="/"
                  className="inline-block mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  デザインを探す
                </a>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayDesigns.map((design, index) => {
                  // UserContextの状態を反映
                  const designWithUserState = {
                    ...design,
                    isPurchased: purchasedDesigns.includes(design.id)
                  }
                  return (
                    <DesignCard key={design.id} design={designWithUserState} index={index} />
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}