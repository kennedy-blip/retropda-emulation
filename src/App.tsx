import { useState } from 'react'
import { AppLauncher } from './components/AppLauncher'
import { DateBook } from './components/DateBook'
import { AddressBook } from './components/AddressBook'
import { MemoPad } from './components/MemoPad'
import { GraffitiArea } from './components/GraffitiArea'
import { StatusBar } from './components/StatusBar'

export type App = 'launcher' | 'datebook' | 'address' | 'memo'

export interface Contact {
  id: string
  firstName: string
  lastName: string
  phone: string
  email: string
  company: string
}

export interface Event {
  id: string
  title: string
  date: string
  time: string
  description: string
}

export interface Memo {
  id: string
  title: string
  content: string
  created: string
}

function App() {
  const [currentApp, setCurrentApp] = useState<App>('launcher')
  const [showGraffiti, setShowGraffiti] = useState(false)
  const [graffitiText, setGraffitiText] = useState('')
  const [currentTime, setCurrentTime] = useState(new Date())
  
  const [contacts, setContacts] = useState<Contact[]>([
    { id: '1', firstName: 'John', lastName: 'Smith', phone: '555-0123', email: 'john@email.com', company: 'Tech Corp' },
    { id: '2', firstName: 'Jane', lastName: 'Doe', phone: '555-0456', email: 'jane@email.com', company: 'Design Inc' },
    { id: '3', firstName: 'Bob', lastName: 'Johnson', phone: '555-0789', email: 'bob@email.com', company: 'Sales Co' },
  ])

  const [events, setEvents] = useState<Event[]>([
    { id: '1', title: 'Team Meeting', date: '2024-01-15', time: '10:00', description: 'Weekly team sync' },
    { id: '2', title: 'Lunch with Client', date: '2024-01-15', time: '12:30', description: 'Discuss new project' },
    { id: '3', title: 'Product Review', date: '2024-01-16', time: '14:00', description: 'Q1 product roadmap' },
  ])

  const [memos, setMemos] = useState<Memo[]>([
    { id: '1', title: 'Shopping List', content: 'Milk, Bread, Eggs, Coffee', created: '2024-01-10' },
    { id: '2', title: 'Ideas', content: 'New app concept for productivity', created: '2024-01-12' },
    { id: '3', title: 'Passwords', content: '***REDACTED***', created: '2024-01-14' },
  ])

  // Update time every minute
  useState(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000)
    return () => clearInterval(timer)
  })

  const renderApp = () => {
    switch (currentApp) {
      case 'datebook':
        return <DateBook events={events} setEvents={setEvents} graffitiText={graffitiText} setGraffitiText={setGraffitiText} />
      case 'address':
        return <AddressBook contacts={contacts} setContacts={setContacts} graffitiText={graffitiText} setGraffitiText={setGraffitiText} />
      case 'memo':
        return <MemoPad memos={memos} setMemos={setMemos} graffitiText={graffitiText} setGraffitiText={setGraffitiText} />
      default:
        return <AppLauncher onAppSelect={setCurrentApp} />
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-800 to-slate-900 flex items-center justify-center p-4">
      {/* Palm Pilot Device */}
      <div className="relative">
        {/* Device Body */}
        <div className="bg-gradient-to-b from-gray-300 via-gray-400 to-gray-500 rounded-t-[40px] rounded-b-[20px] p-3 shadow-2xl border-2 border-gray-400">
          {/* Brand Label */}
          <div className="text-center mb-2">
            <span className="text-xs font-bold text-gray-600 tracking-widest">palm</span>
            <span className="text-[8px] text-gray-500 ml-1">III</span>
          </div>

          {/* LCD Screen Bezel */}
          <div className="bg-gradient-to-b from-gray-600 to-gray-700 rounded-lg p-2 shadow-inner">
            {/* LCD Screen */}
            <div className="w-[280px] h-[320px] bg-gradient-to-b from-[#9ead86] to-[#8a9d72] rounded border-2 border-gray-500 shadow-inner overflow-hidden flex flex-col">
              {/* Status Bar */}
              <StatusBar 
                currentApp={currentApp} 
                currentTime={currentTime} 
                onHomeClick={() => setCurrentApp('launcher')}
                batteryLevel={78}
              />
              
              {/* App Content */}
              <div className="flex-1 overflow-hidden">
                {renderApp()}
              </div>

              {/* Graffiti Area Toggle */}
              {currentApp !== 'launcher' && (
                <div 
                  className="h-8 bg-[#8a9d72] border-t-2 border-[#6b7d56] flex items-center justify-center cursor-pointer"
                  onClick={() => setShowGraffiti(!showGraffiti)}
                >
                  <span className="text-[10px] text-gray-700 font-mono">
                    {showGraffiti ? '▼ Hide Graffiti' : '▲ Tap for Graffiti'}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Hardware Buttons */}
          <div className="mt-4 flex justify-center gap-8">
            <div className="flex gap-4">
              <button 
                onClick={() => setShowGraffiti(!showGraffiti)}
                className="w-10 h-8 bg-gradient-to-b from-gray-200 to-gray-400 rounded shadow-md hover:from-gray-100 active:shadow-inner text-[8px] text-gray-600 font-bold"
              >
                1
              </button>
              <button 
                onClick={() => setShowGraffiti(!showGraffiti)}
                className="w-10 h-8 bg-gradient-to-b from-gray-200 to-gray-400 rounded shadow-md hover:from-gray-100 active:shadow-inner text-[8px] text-gray-600 font-bold"
              >
                2
              </button>
            </div>
          </div>

          {/* Navigation Pad */}
          <div className="mt-4 flex justify-center">
            <div className="w-20 h-20 bg-gradient-to-b from-gray-200 to-gray-400 rounded-full shadow-lg flex items-center justify-center">
              <button 
                onClick={() => setCurrentApp('launcher')}
                className="w-12 h-12 bg-gradient-to-b from-gray-100 to-gray-300 rounded-full shadow-inner hover:from-white active:from-gray-200 flex items-center justify-center"
              >
                <span className="text-[8px] text-gray-600 font-bold">HOME</span>
              </button>
            </div>
          </div>

          {/* App Buttons */}
          <div className="mt-4 flex justify-center gap-3">
            <button 
              onClick={() => setCurrentApp('datebook')}
              className="px-3 py-1.5 bg-gradient-to-b from-gray-200 to-gray-400 rounded text-[9px] text-gray-600 font-bold shadow hover:from-gray-100 active:shadow-inner"
            >
              Date
            </button>
            <button 
              onClick={() => setCurrentApp('address')}
              className="px-3 py-1.5 bg-gradient-to-b from-gray-200 to-gray-400 rounded text-[9px] text-gray-600 font-bold shadow hover:from-gray-100 active:shadow-inner"
            >
              Address
            </button>
            <button 
              onClick={() => setCurrentApp('memo')}
              className="px-3 py-1.5 bg-gradient-to-b from-gray-200 to-gray-400 rounded text-[9px] text-gray-600 font-bold shadow hover:from-gray-100 active:shadow-inner"
            >
              Memo
            </button>
          </div>

          {/* Graffiti Area */}
          {showGraffiti && currentApp !== 'launcher' && (
            <GraffitiArea 
              onText={setGraffitiText} 
              graffitiText={graffitiText}
            />
          )}
        </div>

        {/* Palm Logo at bottom */}
        <div className="text-center mt-2">
          <div className="inline-block bg-gradient-to-r from-gray-400 via-gray-300 to-gray-400 px-4 py-1 rounded-b-lg">
            <span className="text-[10px] font-bold text-gray-600">Palm Computing</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
