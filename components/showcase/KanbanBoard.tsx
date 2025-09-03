'use client'

import { useState } from 'react'
import { Plus, MoreHorizontal, Clock, User } from 'lucide-react'

interface Task {
  id: string
  title: string
  description: string
  priority: 'low' | 'medium' | 'high'
  assignee: string
  dueDate: string
}

interface Column {
  id: string
  title: string
  tasks: Task[]
  color: string
}

export default function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>([
    {
      id: 'todo',
      title: 'To Do',
      color: 'from-gray-400 to-gray-600',
      tasks: [
        {
          id: '1',
          title: 'Design new landing page',
          description: 'Create mockups for the marketing site',
          priority: 'high',
          assignee: 'Alice',
          dueDate: 'Dec 15',
        },
        {
          id: '2',
          title: 'Update documentation',
          description: 'Add API endpoints documentation',
          priority: 'low',
          assignee: 'Bob',
          dueDate: 'Dec 20',
        },
      ],
    },
    {
      id: 'progress',
      title: 'In Progress',
      color: 'from-blue-400 to-blue-600',
      tasks: [
        {
          id: '3',
          title: 'Implement authentication',
          description: 'Add OAuth2 login functionality',
          priority: 'high',
          assignee: 'Carol',
          dueDate: 'Dec 18',
        },
      ],
    },
    {
      id: 'review',
      title: 'Review',
      color: 'from-purple-400 to-purple-600',
      tasks: [
        {
          id: '4',
          title: 'Code review PR #123',
          description: 'Review payment integration changes',
          priority: 'medium',
          assignee: 'David',
          dueDate: 'Dec 16',
        },
      ],
    },
    {
      id: 'done',
      title: 'Done',
      color: 'from-green-400 to-green-600',
      tasks: [
        {
          id: '5',
          title: 'Setup CI/CD pipeline',
          description: 'Configure GitHub Actions',
          priority: 'medium',
          assignee: 'Eve',
          dueDate: 'Dec 14',
        },
      ],
    },
  ])

  const [draggedTask, setDraggedTask] = useState<{ task: Task; fromColumn: string } | null>(null)

  const handleDragStart = (task: Task, columnId: string) => {
    setDraggedTask({ task, fromColumn: columnId })
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent, toColumnId: string) => {
    e.preventDefault()
    if (!draggedTask) return

    setColumns(cols => cols.map(col => {
      if (col.id === draggedTask.fromColumn) {
        return {
          ...col,
          tasks: col.tasks.filter(t => t.id !== draggedTask.task.id)
        }
      }
      if (col.id === toColumnId) {
        return {
          ...col,
          tasks: [...col.tasks, draggedTask.task]
        }
      }
      return col
    }))
    setDraggedTask(null)
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700'
      case 'medium': return 'bg-yellow-100 text-yellow-700'
      case 'low': return 'bg-green-100 text-green-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="h-full bg-gray-50 p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Project Board</h2>
        <p className="text-gray-600 text-sm mt-1">Drag and drop tasks to update their status</p>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4">
        {columns.map(column => (
          <div
            key={column.id}
            className="flex-shrink-0 w-80"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className="bg-white rounded-lg shadow-sm">
              <div className={`h-1 bg-gradient-to-r ${column.color} rounded-t-lg`} />
              <div className="p-3 border-b">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900">{column.title}</h3>
                  <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                    {column.tasks.length}
                  </span>
                </div>
              </div>

              <div className="p-3 space-y-3 min-h-[400px]">
                {column.tasks.map(task => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={() => handleDragStart(task, column.id)}
                    className="bg-white border rounded-lg p-3 cursor-move hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 text-sm">{task.title}</h4>
                      <button className="text-gray-400 hover:text-gray-600">
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                    
                    <p className="text-gray-600 text-xs mb-3">{task.description}</p>
                    
                    <div className="flex items-center justify-between">
                      <span className={`text-xs px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <div className="flex items-center gap-3 text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          <span className="text-xs">{task.dueDate}</span>
                        </div>
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-indigo-400 to-purple-400" title={task.assignee} />
                      </div>
                    </div>
                  </div>
                ))}
                
                <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-gray-400 hover:text-gray-600 transition-colors flex items-center justify-center gap-1">
                  <Plus className="w-4 h-4" />
                  <span className="text-sm">Add task</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}