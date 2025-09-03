import dynamic from 'next/dynamic'
import { ComponentType } from 'react'

// コンポーネントレジストリ
// 実際のコンポーネントを動的にインポート
export const componentRegistry: Record<string, () => Promise<{ default: ComponentType }>> = {
  // Original components
  'gradient-wave': () => import('@/components/showcase/backgrounds/GradientWave'),
  'glassmorphism-button': () => import('@/components/showcase/buttons/GlassmorphismButton'),
  'glassmorphism-card': () => import('@/components/showcase/cards/GlassmorphismCard'),
  'modern-card': () => import('@/components/showcase/cards/ModernCard'),
  'animated-form': () => import('@/components/showcase/forms/AnimatedForm'),
  
  // Live coding showcase components
  'real-time-chat': () => import('@/components/showcase/RealTimeChat'),
  'product-3d': () => import('@/components/showcase/Product3D'),
  'kanban-board': () => import('@/components/showcase/KanbanBoard'),
  'particle-animation': () => import('@/components/showcase/ParticleAnimation'),
  'music-player': () => import('@/components/showcase/MusicPlayer'),
  'data-dashboard': () => import('@/components/showcase/DataDashboard'),
  'code-editor': () => import('@/components/showcase/CodeEditor'),
  'weather-app': () => import('@/components/showcase/WeatherApp'),
}

// デザインIDとコンポーネントのマッピング
// mockDataの画像に対応する実際のコンポーネント
export const designComponentMap: Record<string, string> = {
  '1': 'gradient-wave',        // Animated Gradient Background
  '2': 'real-time-chat',       // Real-time Chat Interface
  '3': 'product-3d',           // 3D Product Showcase
  '4': 'kanban-board',         // Kanban Board Application
  '5': 'particle-animation',   // Particle Animation System
  '6': 'music-player',         // Music Player Interface
  '7': 'data-dashboard',       // Interactive Data Dashboard
  '8': 'code-editor',          // Code Editor Component
  '9': 'weather-app',          // Weather App Interface
}

// 動的コンポーネントローダー
export function loadComponent(componentKey: string) {
  const loader = componentRegistry[componentKey]
  if (!loader) {
    console.warn(`Component ${componentKey} not found in registry`)
    return null
  }
  
  return dynamic(loader, {
    loading: () => <ComponentLoader />,
    ssr: false,
  })
}

// ローディングコンポーネント
function ComponentLoader() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="text-center">
        <div className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
        <p className="text-gray-600">Loading component...</p>
      </div>
    </div>
  )
}