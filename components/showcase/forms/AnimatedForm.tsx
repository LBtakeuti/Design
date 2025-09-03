'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, Lock, User, ArrowRight } from 'lucide-react'

export default function AnimatedForm() {
  const [focused, setFocused] = useState<string | null>(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Form submitted! (Demo only)')
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      className="w-full max-w-md space-y-6 bg-white p-8 rounded-2xl shadow-xl"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Sign Up</h2>
        <p className="text-gray-600 mt-2">Create your account</p>
      </div>

      <div className="space-y-4">
        <motion.div
          animate={{ scale: focused === 'name' ? 1.02 : 1 }}
          className="relative"
        >
          <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
            focused === 'name' ? 'text-purple-500' : 'text-gray-400'
          }`} />
          <input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            onFocus={() => setFocused('name')}
            onBlur={() => setFocused(null)}
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
          />
        </motion.div>

        <motion.div
          animate={{ scale: focused === 'email' ? 1.02 : 1 }}
          className="relative"
        >
          <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
            focused === 'email' ? 'text-purple-500' : 'text-gray-400'
          }`} />
          <input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            onFocus={() => setFocused('email')}
            onBlur={() => setFocused(null)}
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
          />
        </motion.div>

        <motion.div
          animate={{ scale: focused === 'password' ? 1.02 : 1 }}
          className="relative"
        >
          <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
            focused === 'password' ? 'text-purple-500' : 'text-gray-400'
          }`} />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            onFocus={() => setFocused('password')}
            onBlur={() => setFocused(null)}
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-500 focus:outline-none transition-colors"
          />
        </motion.div>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        type="submit"
        className="w-full py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
      >
        Create Account
        <ArrowRight className="w-5 h-5" />
      </motion.button>

      <p className="text-center text-sm text-gray-600">
        Already have an account?{' '}
        <a href="#" className="text-purple-500 hover:underline">
          Sign in
        </a>
      </p>
    </motion.form>
  )
}