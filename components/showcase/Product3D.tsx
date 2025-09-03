'use client'

import { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Box, Sphere, Torus } from '@react-three/drei'
import * as THREE from 'three'

function Product({ color }: { color: string }) {
  const meshRef = useRef<THREE.Mesh>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime) * 0.1
    }
  })

  return (
    <group>
      <Box
        ref={meshRef}
        args={[2, 2, 2]}
        position={[0, 0, 0]}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        scale={hovered ? 1.1 : 1}
      >
        <meshStandardMaterial 
          color={color} 
          metalness={0.8}
          roughness={0.2}
        />
      </Box>
      <Sphere args={[0.5]} position={[2, 0, 0]}>
        <meshStandardMaterial color="#ff6b6b" emissive="#ff6b6b" emissiveIntensity={0.2} />
      </Sphere>
      <Torus args={[1.5, 0.1]} position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#4ecdc4" metalness={1} roughness={0} />
      </Torus>
    </group>
  )
}

export default function Product3D() {
  const [productColor, setProductColor] = useState('#6366f1')
  const [autoRotate, setAutoRotate] = useState(true)

  const colors = [
    { name: 'Indigo', value: '#6366f1' },
    { name: 'Purple', value: '#a855f7' },
    { name: 'Pink', value: '#ec4899' },
    { name: 'Blue', value: '#3b82f6' },
    { name: 'Green', value: '#10b981' },
  ]

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="flex-1 relative">
        <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <pointLight position={[-10, -10, -5]} intensity={0.5} />
          <Product color={productColor} />
          <OrbitControls 
            enablePan={false}
            enableZoom={true}
            autoRotate={autoRotate}
            autoRotateSpeed={2}
          />
          <gridHelper args={[10, 10]} />
        </Canvas>
        
        <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md rounded-lg p-2">
          <button
            onClick={() => setAutoRotate(!autoRotate)}
            className="px-3 py-1 text-white text-sm hover:bg-white/20 rounded transition-colors"
          >
            {autoRotate ? 'Stop' : 'Start'} Rotation
          </button>
        </div>
      </div>
      
      <div className="p-4 bg-black/50 backdrop-blur-sm">
        <h3 className="text-white text-sm font-medium mb-3">Material Options</h3>
        <div className="flex gap-2">
          {colors.map((c) => (
            <button
              key={c.value}
              onClick={() => setProductColor(c.value)}
              className={`w-10 h-10 rounded-lg border-2 transition-all ${
                productColor === c.value ? 'border-white scale-110' : 'border-transparent'
              }`}
              style={{ backgroundColor: c.value }}
              title={c.name}
            />
          ))}
        </div>
        <p className="text-gray-400 text-xs mt-3">
          Use mouse to rotate • Scroll to zoom • Click colors to change material
        </p>
      </div>
    </div>
  )
}