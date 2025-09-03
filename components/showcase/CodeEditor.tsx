'use client'

import { useState } from 'react'
import { Copy, Check, Play, Settings, FileText, Terminal } from 'lucide-react'

export default function CodeEditor() {
  const [code, setCode] = useState(`function fibonacci(n) {
  if (n <= 1) return n;
  
  const memo = [0, 1];
  
  for (let i = 2; i <= n; i++) {
    memo[i] = memo[i - 1] + memo[i - 2];
  }
  
  return memo[n];
}

// Example usage
console.log(fibonacci(10)); // 55
console.log(fibonacci(20)); // 6765`)

  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  const [copied, setCopied] = useState(false)
  const [output, setOutput] = useState('')
  const [activeTab, setActiveTab] = useState('code')

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleRun = () => {
    setActiveTab('output')
    setOutput('55\n6765\n\n✓ Code executed successfully')
  }

  const syntaxHighlight = (code: string) => {
    const keywords = /\b(function|if|return|const|let|for|console|log)\b/g
    const strings = /(["'])(?:(?=(\\?))\2.)*?\1/g
    const comments = /(\/\/.*$)|(\/\*[\s\S]*?\*\/)/gm
    const numbers = /\b\d+\b/g
    
    let highlighted = code
      .replace(strings, '<span class="text-green-400">$&</span>')
      .replace(comments, '<span class="text-gray-500">$&</span>')
      .replace(keywords, '<span class="text-purple-400">$&</span>')
      .replace(numbers, '<span class="text-orange-400">$&</span>')
    
    return highlighted
  }

  const lineNumbers = code.split('\n').map((_, i) => i + 1)

  return (
    <div className={`h-full flex flex-col ${theme === 'dark' ? 'bg-gray-900' : 'bg-white'}`}>
      <div className={`border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'} p-3`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileText className={`w-5 h-5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`} />
            <span className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
              fibonacci.js
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark' 
                  ? 'hover:bg-gray-800 text-gray-400 hover:text-gray-200' 
                  : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
              }`}
            >
              {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
            <button
              onClick={handleRun}
              className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition-all"
            >
              <Play className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className={`p-2 rounded-lg transition-colors ${
                theme === 'dark' 
                  ? 'hover:bg-gray-800 text-gray-400 hover:text-gray-200' 
                  : 'hover:bg-gray-100 text-gray-600 hover:text-gray-900'
              }`}
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex-1 flex">
        <div className={`p-4 ${theme === 'dark' ? 'bg-gray-800 text-gray-500' : 'bg-gray-50 text-gray-400'} text-right pr-2`}>
          {lineNumbers.map(num => (
            <div key={num} className="text-sm leading-6 select-none">
              {num}
            </div>
          ))}
        </div>
        
        <div className="flex-1 p-4 overflow-auto">
          <pre className={`text-sm leading-6 font-mono ${theme === 'dark' ? 'text-gray-300' : 'text-gray-800'}`}>
            <code dangerouslySetInnerHTML={{ __html: syntaxHighlight(code) }} />
          </pre>
        </div>
      </div>

      <div className={`border-t ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="flex">
          <button
            onClick={() => setActiveTab('code')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'code'
                ? theme === 'dark' 
                  ? 'bg-gray-800 text-white border-b-2 border-indigo-500'
                  : 'bg-gray-100 text-gray-900 border-b-2 border-indigo-500'
                : theme === 'dark'
                  ? 'text-gray-400 hover:text-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Editor
          </button>
          <button
            onClick={() => setActiveTab('output')}
            className={`px-4 py-2 text-sm font-medium transition-colors flex items-center gap-2 ${
              activeTab === 'output'
                ? theme === 'dark' 
                  ? 'bg-gray-800 text-white border-b-2 border-indigo-500'
                  : 'bg-gray-100 text-gray-900 border-b-2 border-indigo-500'
                : theme === 'dark'
                  ? 'text-gray-400 hover:text-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Terminal className="w-4 h-4" />
            Output
          </button>
        </div>
        
        {activeTab === 'output' && output && (
          <div className={`p-4 font-mono text-sm ${
            theme === 'dark' 
              ? 'bg-gray-800 text-green-400' 
              : 'bg-gray-50 text-green-600'
          }`}>
            <pre>{output}</pre>
          </div>
        )}
      </div>
    </div>
  )
}