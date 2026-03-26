import { App } from '../App'

interface StatusBarProps {
  currentApp: App
  currentTime: Date
  onHomeClick: () => void
  batteryLevel: number
}

export function StatusBar({ currentApp, currentTime, onHomeClick, batteryLevel }: StatusBarProps) {
  const getAppTitle = () => {
    switch (currentApp) {
      case 'datebook': return 'Date Book'
      case 'address': return 'Address'
      case 'memo': return 'Memo Pad'
      default: return 'Palm OS'
    }
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit',
      hour12: true 
    })
  }

  return (
    <div className="h-6 bg-[#6b7d56] flex items-center justify-between px-2 border-b border-[#5a6d46]">
      {/* App Title */}
      <div className="flex items-center gap-1">
        <button 
          onClick={onHomeClick}
          className="w-4 h-4 bg-[#7a8d62] rounded flex items-center justify-center hover:bg-[#8a9d72]"
        >
          <span className="text-[8px]">🏠</span>
        </button>
        <span className="text-[9px] text-gray-900 font-bold">{getAppTitle()}</span>
      </div>

      {/* System Info */}
      <div className="flex items-center gap-2">
        {/* Battery */}
        <div className="flex items-center gap-0.5">
          <div className="w-6 h-3 border border-gray-800 rounded-sm p-0.5">
            <div 
              className="h-full bg-gray-800 rounded-sm" 
              style={{ width: `${batteryLevel}%` }}
            />
          </div>
          <span className="text-[7px] text-gray-800">{batteryLevel}%</span>
        </div>
        
        {/* Time */}
        <span className="text-[9px] text-gray-900 font-mono">{formatTime(currentTime)}</span>
      </div>
    </div>
  )
}
