import { useState } from 'react'
import { Event } from '../App'

interface DateBookProps {
  events: Event[]
  setEvents: (events: Event[]) => void
  graffitiText: string
  setGraffitiText: (text: string) => void
}

export function DateBook({ events, setEvents, graffitiText, setGraffitiText }: DateBookProps) {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showAddForm, setShowAddForm] = useState(false)
  const [editingEvent, setEditingEvent] = useState<Event | null>(null)
  const [formData, setFormData] = useState({ title: '', time: '', description: '' })

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { 
      weekday: 'short',
      month: 'short', 
      day: 'numeric' 
    })
  }

  const toDateString = (date: Date) => {
    return date.toISOString().split('T')[0]
  }

  const selectedDateStr = toDateString(selectedDate)
  const dayEvents = events.filter(e => e.date === selectedDateStr)

  const navigateDay = (direction: number) => {
    const newDate = new Date(selectedDate)
    newDate.setDate(newDate.getDate() + direction)
    setSelectedDate(newDate)
  }

  const handleAdd = () => {
    if (formData.title) {
      const newEvent: Event = {
        id: Date.now().toString(),
        title: formData.title,
        date: selectedDateStr,
        time: formData.time,
        description: formData.description
      }
      setEvents([...events, newEvent])
      setFormData({ title: '', time: '', description: '' })
      setShowAddForm(false)
      setGraffitiText('')
    }
  }

  const handleEdit = () => {
    if (editingEvent && formData.title) {
      setEvents(events.map(e => 
        e.id === editingEvent.id 
          ? { ...e, title: formData.title, time: formData.time, description: formData.description }
          : e
      ))
      setEditingEvent(null)
      setFormData({ title: '', time: '', description: '' })
      setGraffitiText('')
    }
  }

  const handleDelete = (id: string) => {
    setEvents(events.filter(e => e.id !== id))
  }

  const startEdit = (event: Event) => {
    setEditingEvent(event)
    setFormData({ title: event.title, time: event.time, description: event.description })
  }

  // Update title when graffiti text changes
  if (graffitiText && !showAddForm && !editingEvent) {
    setShowAddForm(true)
    setFormData(prev => ({ ...prev, title: graffitiText }))
    setGraffitiText('')
  }

  return (
    <div className="h-full flex flex-col text-gray-800">
      {/* Date Navigation */}
      <div className="flex items-center justify-between px-2 py-1 bg-[#8a9d72] border-b border-[#6b7d56]">
        <button 
          onClick={() => navigateDay(-1)}
          className="px-2 py-0.5 text-xs bg-[#7a8d62] rounded hover:bg-[#6b7d56] active:bg-[#5a6d46]"
        >
          ◀
        </button>
        <span className="text-[11px] font-bold">{formatDate(selectedDate)}</span>
        <button 
          onClick={() => navigateDay(1)}
          className="px-2 py-0.5 text-xs bg-[#7a8d62] rounded hover:bg-[#6b7d56] active:bg-[#5a6d46]"
        >
          ▶
        </button>
      </div>

      {/* Event List */}
      <div className="flex-1 overflow-y-auto p-2">
        {showAddForm || editingEvent ? (
          <div className="space-y-2">
            <div className="text-[10px] font-bold text-gray-700">
              {editingEvent ? 'Edit Event' : 'New Event'}
            </div>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Title"
              className="w-full px-2 py-1 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none focus:border-gray-600"
            />
            <input
              type="time"
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full px-2 py-1 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none focus:border-gray-600"
            />
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Description"
              className="w-full px-2 py-1 text-[10px] bg-[#9ead86] border border-[#6b7d56] rounded focus:outline-none focus:border-gray-600 h-16 resize-none"
            />
            <div className="flex gap-2">
              <button
                onClick={editingEvent ? handleEdit : handleAdd}
                className="flex-1 py-1 text-[10px] bg-[#6b7d56] text-white rounded hover:bg-[#5a6d46]"
              >
                {editingEvent ? 'Save' : 'Add'}
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false)
                  setEditingEvent(null)
                  setFormData({ title: '', time: '', description: '' })
                }}
                className="flex-1 py-1 text-[10px] bg-[#7a8d62] rounded hover:bg-[#6b7d56]"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            {dayEvents.length === 0 ? (
              <div className="text-center text-[10px] text-gray-600 mt-4">
                No events scheduled
              </div>
            ) : (
              <div className="space-y-2">
                {dayEvents.sort((a, b) => a.time.localeCompare(b.time)).map((event) => (
                  <div 
                    key={event.id}
                    className="p-2 bg-[#8a9d72] rounded border border-[#6b7d56]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono text-gray-700">{event.time || '---'}</span>
                          <span className="text-[10px] font-bold">{event.title}</span>
                        </div>
                        {event.description && (
                          <p className="text-[9px] text-gray-700 mt-1">{event.description}</p>
                        )}
                      </div>
                      <div className="flex gap-1">
                        <button
                          onClick={() => startEdit(event)}
                          className="w-5 h-5 text-[8px] bg-[#7a8d62] rounded hover:bg-[#6b7d56]"
                        >
                          ✎
                        </button>
                        <button
                          onClick={() => handleDelete(event.id)}
                          className="w-5 h-5 text-[8px] bg-[#7a8d62] rounded hover:bg-[#6b7d56]"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Add Button */}
      {!showAddForm && !editingEvent && (
        <div className="p-2 border-t border-[#6b7d56]">
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full py-1 text-[10px] bg-[#6b7d56] text-white rounded hover:bg-[#5a6d46]"
          >
            + New Event
          </button>
        </div>
      )}
    </div>
  )
}
