'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Smile, Paperclip, MoreVertical } from 'lucide-react'

interface Message {
  id: string
  user: string
  avatar: string
  message: string
  time: string
  isTyping?: boolean
  reactions?: string[]
}

export default function RealTimeChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      user: 'Alice',
      avatar: 'from-blue-400 to-blue-600',
      message: 'Hey everyone! How\'s the project going?',
      time: '10:30 AM',
      reactions: ['👍', '😊'],
    },
    {
      id: '2',
      user: 'Bob',
      avatar: 'from-green-400 to-green-600',
      message: 'Great! Just finished the API integration.',
      time: '10:32 AM',
      reactions: ['🎉'],
    },
    {
      id: '3',
      user: 'Carol',
      avatar: 'from-purple-400 to-purple-600',
      message: 'I\'m working on the UI components. Should be done by EOD.',
      time: '10:35 AM',
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isTyping) {
        setIsTyping(true)
        setTimeout(() => {
          setIsTyping(false)
          setMessages(prev => [...prev, {
            id: Date.now().toString(),
            user: 'David',
            avatar: 'from-orange-400 to-orange-600',
            message: 'Looking forward to the demo tomorrow! 🚀',
            time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
          }])
        }, 2000)
      }
    }, 5000)

    return () => clearTimeout(timer)
  }, [isTyping])

  const sendMessage = () => {
    if (inputValue.trim()) {
      setMessages([...messages, {
        id: Date.now().toString(),
        user: 'You',
        avatar: 'from-indigo-400 to-indigo-600',
        message: inputValue,
        time: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      }])
      setInputValue('')
    }
  }

  const addReaction = (messageId: string, emoji: string) => {
    setMessages(messages.map(msg => {
      if (msg.id === messageId) {
        const reactions = msg.reactions || []
        if (!reactions.includes(emoji)) {
          return { ...msg, reactions: [...reactions, emoji] }
        }
      }
      return msg
    }))
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="border-b px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex -space-x-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-white" />
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-green-600 border-2 border-white" />
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Team Chat</h3>
            <p className="text-xs text-gray-500">4 members online</p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <MoreVertical className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex gap-3 ${msg.user === 'You' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${msg.avatar} flex-shrink-0`} />
            <div className={`max-w-[70%] ${msg.user === 'You' ? 'items-end' : ''}`}>
              <div className="flex items-baseline gap-2 mb-1">
                <span className="text-sm font-medium text-gray-900">{msg.user}</span>
                <span className="text-xs text-gray-500">{msg.time}</span>
              </div>
              <div className={`rounded-2xl px-4 py-2 ${
                msg.user === 'You' 
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white' 
                  : 'bg-gray-100 text-gray-900'
              }`}>
                {msg.message}
              </div>
              {msg.reactions && (
                <div className="flex gap-1 mt-1">
                  {msg.reactions.map((emoji, idx) => (
                    <span key={idx} className="text-sm bg-gray-100 rounded-full px-2 py-0.5">
                      {emoji}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-orange-600" />
            <div className="bg-gray-100 rounded-2xl px-4 py-2">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="border-t p-4">
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Paperclip className="w-5 h-5 text-gray-600" />
          </button>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
            <Smile className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={sendMessage}
            className="p-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition-all"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}