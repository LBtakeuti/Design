'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface UserContextType {
  purchasedDesigns: string[]
  likedDesigns: string[]
  addPurchase: (designId: string) => void
  removePurchase: (designId: string) => void
  toggleLike: (designId: string) => void
  isPurchased: (designId: string) => boolean
  isLiked: (designId: string) => boolean
}

const UserContext = createContext<UserContextType | undefined>(undefined)

export function UserProvider({ children }: { children: ReactNode }) {
  const [purchasedDesigns, setPurchasedDesigns] = useState<string[]>(['2', '6']) // サンプルデータ
  const [likedDesigns, setLikedDesigns] = useState<string[]>(['1', '3', '5']) // サンプルデータ

  // ローカルストレージから読み込み
  useEffect(() => {
    const savedPurchases = localStorage.getItem('purchasedDesigns')
    const savedLikes = localStorage.getItem('likedDesigns')
    
    if (savedPurchases) {
      setPurchasedDesigns(JSON.parse(savedPurchases))
    }
    if (savedLikes) {
      setLikedDesigns(JSON.parse(savedLikes))
    }
  }, [])

  // ローカルストレージに保存
  useEffect(() => {
    localStorage.setItem('purchasedDesigns', JSON.stringify(purchasedDesigns))
  }, [purchasedDesigns])

  useEffect(() => {
    localStorage.setItem('likedDesigns', JSON.stringify(likedDesigns))
  }, [likedDesigns])

  const addPurchase = (designId: string) => {
    setPurchasedDesigns(prev => [...prev, designId])
  }

  const removePurchase = (designId: string) => {
    setPurchasedDesigns(prev => prev.filter(id => id !== designId))
  }

  const toggleLike = (designId: string) => {
    setLikedDesigns(prev => 
      prev.includes(designId) 
        ? prev.filter(id => id !== designId)
        : [...prev, designId]
    )
  }

  const isPurchased = (designId: string) => purchasedDesigns.includes(designId)
  const isLiked = (designId: string) => likedDesigns.includes(designId)

  return (
    <UserContext.Provider value={{
      purchasedDesigns,
      likedDesigns,
      addPurchase,
      removePurchase,
      toggleLike,
      isPurchased,
      isLiked,
    }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}