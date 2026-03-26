import { useState } from 'react'
import { Memo } from '../App'

interface MemoPadProps {
  memos: Memo[]
  setMemos: (memos: Memo[]) => void
  graffitiText: string
  setGraffitiText: (text: string) => void
}

export function MemoPad({ memos, setMemos, graffitiText, setGraffitiText }: MemoPadProps) {
  const [selectedMemo, setSelectedMemo] = useState<Memo | null>(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingMemo, setEditingMemo] = useState<Memo | null>(null)
  const [formData, setFormData] = useState({ title: '', content: '' })

  const handleAdd = () => {
    if (formData.title || formData.content) {
      const newMemo: Memo = {
        id: Date.now().toString(),
        title: formData.title || 'Untitled',
        content: formData.content,
        created: new Date().toISOString().split('T')[0]
      }
      setMemos([...memos, newMemo])
      setFormData({ title: '', content: '' })
      setShowAddForm(false)
      setGraffitiText('')
    }
  }

  const handleEdit = () => {
    if (editingMemo) {
      setMemos(memos.map(m =>
        m.id === editingMemo.id
          ? { ...m, title: formData.title || 'Untitled', content: formData.content }
          : m
      ))
      setEditingMemo(null)
      setSelectedMemo({ ...editingMemo, title: formData.title || 'Untitled', content: formData.content })
      setFormData({ title: '', content: '' })
      setGraffitiText('')
    }
  }

  const handleDelete = (id: string) => {
    setMemos(memos.filter(m => m.id !== id))
    setSelectedMemo(null)
  }

  const startEdit = (memo: Memo) => {
    setEditingMemo(memo)
    setFormData({ title: memo.title, content: memo.content })
  }

  // Auto-open add form when graffiti text is entered
  if (graffitiText && !showAddForm && !editingMemo && !selectedMemo) {
    setShowAddForm(true)
    setFormData(prev => ({ ...prev, content: graffitiText }))
    setGraffitiText('')
  }

  return (
    <div className="h-full flex flex-col text-gray-800">
      {/* Memo List or Editor */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {/* List View */}
        {!showAddForm && !editingMemo && !selectedMemo && (
          <div className="flex-1 overflow-y-auto">
            {memos.length === 0 ? (
              <div className="text-center text-[10px] text-gray-600 p-4">
                No memos yet
              </div>
            ) : (
              memos.map((memo, index) => (
                <button
                  key={memo.id}
                  onClick={() => setSelectedMemo(memo)}
                  className="w-full text-left px-2 py-2 text-[10px] border-b border-[#6b7d56] hover:bg-[#7a8d62]"
                >
                  <div className="flex items-start gap-2">
                    <span className="text-[9px] text-gray-600 w-4">{index + 1}.</span>
                    <div className="flex-1">
                      <div className="font-bold">{memo.title}</div>
                      <div className="text-[8px] text-gray-600 truncate">{memo.content}</div>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        )}

        {/* Detail View */}
        {selectedMemo && !editingMemo && (
          <div className="flex-1 flex flex-col p-2">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-[#6b7d56]">
              <div className="text-[11px] font-bold">{selectedMemo.title}</div>
              <div className="text-[8px] text-gray-600">{selectedMemo.created}</div>
            </div>
            <div className="flex-1 overflow-y-auto">
              <p className="text-[10px] whitespace-pre-wrap">{selectedMemo.content}</p>
            </div>
            <div className="flex gap-2 pt-2 border-t border-[#6b7d56]">
              <button
                onClick={() => startEdit(selectedMemo)}
                className="flex-1 py-1 text-[10px] bg-[#6b7d56] text-white rounded hover:bg-[#5a6d46]"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(selectedMemo.id)}
                className="flex-1 py-1 text-[10px] bg-[#7a8d62] rounded hover:bg-[#6b7d56]"
              >
                Delete
              </button>
              <button
                onClick={() => setSelectedMemo(null)}
                className="flex-1 py-1 text-[10px] bg-[#7a8d62] rounded hover:bg-[#6b7d56]"
              >
                Back
              </button>
            </div>
          </div>
        )}

        {/* Add/Edit Form */}
        {(showAddForm || editingMemo) && (
          <div className="flex-1 flex flex-col p-2">
            <div className="text-[10px] font-bold text-gray-700 mb-2">
              {editingMemo ? 'Edit Memo' : 'New Memo'}
            </div>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Title"
              className="w-full px-2 py-1 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none mb-2"
            />
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="Write your memo here..."
              className="flex-1 w-full px-2 py-1 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none resize-none"
            />
            <div className="flex gap-2 pt-2">
              <button
                onClick={editingMemo ? handleEdit : handleAdd}
                className="flex-1 py-1 text-[10px] bg-[#6b7d56] text-white rounded hover:bg-[#5a6d46]"
              >
                {editingMemo ? 'Save' : 'Add'}
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false)
                  setEditingMemo(null)
                  setFormData({ title: '', content: '' })
                }}
                className="flex-1 py-1 text-[10px] bg-[#7a8d62] rounded hover:bg-[#6b7d56]"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Add Button */}
      {!showAddForm && !editingMemo && !selectedMemo && (
        <div className="p-2 border-t border-[#6b7d56]">
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full py-1 text-[10px] bg-[#6b7d56] text-white rounded hover:bg-[#5a6d46]"
          >
            + New Memo
          </button>
        </div>
      )}
    </div>
  )
}
