import { App } from '../App'

interface AppLauncherProps {
  onAppSelect: (app: App) => void
}

const apps = [
  { id: 'datebook' as App, name: 'Date Book', icon: '📅' },
  { id: 'address' as App, name: 'Address', icon: '👤' },
  { id: 'memo' as App, name: 'Memo Pad', icon: '📝' },
]

export function AppLauncher({ onAppSelect }: AppLauncherProps) {
  return (
    <div className="h-full p-3">
      {/* Header */}
      <div className="text-center mb-4">
        <h1 className="text-sm font-bold text-gray-800">Applications</h1>
        <div className="h-0.5 bg-gray-600 mt-1 mx-4"></div>
      </div>

      {/* App Grid */}
      <div className="grid grid-cols-3 gap-3">
        {apps.map((app) => (
          <button
            key={app.id}
            onClick={() => onAppSelect(app.id)}
            className="flex flex-col items-center p-2 rounded hover:bg-[#7a8d62] active:bg-[#6b7d56] transition-colors"
          >
            <div className="w-12 h-12 bg-[#7a8d62] rounded-lg flex items-center justify-center text-2xl shadow-inner border border-[#5a6d46]">
              {app.icon}
            </div>
            <span className="text-[9px] text-gray-800 mt-1 font-medium">{app.name}</span>
          </button>
        ))}
      </div>

      {/* System Info */}
      <div className="mt-6 text-center">
        <div className="text-[8px] text-gray-600 space-y-0.5">
          <p>palm III v3.1</p>
          <p>Memory: 1.2 MB free</p>
        </div>
      </div>

      {/* Graffiti Reference */}
      <div className="mt-4 border-t border-gray-600 pt-3">
        <div className="text-[8px] text-gray-700 text-center">
          <p className="font-bold mb-1">Graffiti Quick Tips</p>
          <div className="flex justify-around">
            <div className="text-center">
              <div className="w-6 h-6 bg-[#7a8d62] rounded flex items-center justify-center text-[10px] border border-[#5a6d46]">A</div>
              <span className="text-[7px]">Letter</span>
            </div>
            <div className="text-center">
              <div className="w-6 h-6 bg-[#7a8d62] rounded flex items-center justify-center text-[10px] border border-[#5a6d46]">1</div>
              <span className="text-[7px]">Number</span>
            </div>
            <div className="text-center">
              <div className="w-6 h-6 bg-[#7a8d62] rounded flex items-center justify-center text-[10px] border border-[#5a6d46]">!</div>
              <span className="text-[7px]">Symbol</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
