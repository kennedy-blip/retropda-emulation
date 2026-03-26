import { useRef, useState, useEffect } from 'react'

interface GraffitiAreaProps {
  onText: (text: string) => void
  graffitiText: string
}

export function GraffitiArea({ onText }: GraffitiAreaProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [strokes, setStrokes] = useState<Array<Array<{ x: number; y: number }>>>([])
  const [currentStroke, setCurrentStroke] = useState<Array<{ x: number; y: number }>>([])
  const [textInput, setTextInput] = useState('')
  const [mode, setMode] = useState<'alpha' | 'num' | 'sym'>('alpha')

  const canvasWidth = 260
  const canvasHeight = 80

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // Clear canvas
    ctx.fillStyle = '#8a9d72'
    ctx.fillRect(0, 0, canvasWidth, canvasHeight)

    // Draw grid lines
    ctx.strokeStyle = '#6b7d56'
    ctx.lineWidth = 1
    
    // Vertical center line
    ctx.beginPath()
    ctx.moveTo(canvasWidth / 2, 0)
    ctx.lineTo(canvasWidth / 2, canvasHeight)
    ctx.stroke()

    // Horizontal guides
    ctx.beginPath()
    ctx.moveTo(0, canvasHeight / 3)
    ctx.lineTo(canvasWidth, canvasHeight / 3)
    ctx.moveTo(0, (canvasHeight * 2) / 3)
    ctx.lineTo(canvasWidth, (canvasHeight * 2) / 3)
    ctx.stroke()

    // Draw mode labels
    ctx.fillStyle = '#5a6d46'
    ctx.font = '8px monospace'
    if (mode === 'alpha') {
      ctx.fillText('ABC', 5, 10)
      ctx.fillText('DEF', canvasWidth - 25, 10)
    } else if (mode === 'num') {
      ctx.fillText('123', 5, 10)
      ctx.fillText('456', canvasWidth - 25, 10)
    } else {
      ctx.fillText('!@#', 5, 10)
      ctx.fillText('&*(', canvasWidth - 25, 10)
    }

    // Draw all strokes
    ctx.strokeStyle = '#2a3a1a'
    ctx.lineWidth = 2
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'

    const allStrokes = [...strokes, currentStroke]
    allStrokes.forEach(stroke => {
      if (stroke.length < 2) return
      ctx.beginPath()
      ctx.moveTo(stroke[0].x, stroke[0].y)
      for (let i = 1; i < stroke.length; i++) {
        ctx.lineTo(stroke[i].x, stroke[i].y)
      }
      ctx.stroke()
    })
  }, [strokes, currentStroke, mode])

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    }
  }

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    setIsDrawing(true)
    const pos = getPos(e)
    setCurrentStroke([pos])
  }

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return
    e.preventDefault()
    const pos = getPos(e)
    setCurrentStroke(prev => [...prev, pos])
  }

  const stopDrawing = () => {
    if (!isDrawing) return
    setIsDrawing(false)
    if (currentStroke.length > 2) {
      setStrokes(prev => [...prev, currentStroke])
    }
    setCurrentStroke([])
  }

  // Simple character recognition based on stroke patterns
  const recognizeCharacter = () => {
    if (strokes.length === 0) return ''

    const lastStroke = strokes[strokes.length - 1]
    if (lastStroke.length < 3) return ''

    // Get stroke bounds
    const xs = lastStroke.map(p => p.x)
    const ys = lastStroke.map(p => p.y)
    const minX = Math.min(...xs)
    const maxX = Math.max(...xs)
    const minY = Math.min(...ys)
    const maxY = Math.max(...ys)
    const width = maxX - minX
    const height = maxY - minY
    // Start and end points
    const start = lastStroke[0]
    const end = lastStroke[lastStroke.length - 1]

    // Count direction changes
    let xChanges = 0
    let yChanges = 0
    for (let i = 2; i < lastStroke.length; i++) {
      if ((lastStroke[i].x - lastStroke[i-1].x) * (lastStroke[i-1].x - lastStroke[i-2].x) < 0) xChanges++
      if ((lastStroke[i].y - lastStroke[i-1].y) * (lastStroke[i-1].y - lastStroke[i-2].y) < 0) yChanges++
    }

    // Simple pattern matching
    const chars = mode === 'alpha' 
      ? ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v', 'w', 'x', 'y', 'z']
      : mode === 'num'
      ? ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']
      : ['!', '@', '#', '$', '%', '&', '*', '(', ')', ' ']

    // Very simplified recognition - returns a character based on stroke characteristics
    const charIndex = Math.floor((start.x + end.y + width + height) * 7) % chars.length
    return chars[charIndex]
  }

  const handleStrokeComplete = () => {
    const char = recognizeCharacter()
    if (char) {
      setTextInput(prev => prev + char)
      onText(textInput + char)
    }
  }

  useEffect(() => {
    if (strokes.length > 0 && !isDrawing) {
      const timer = setTimeout(handleStrokeComplete, 300)
      return () => clearTimeout(timer)
    }
  }, [strokes.length, isDrawing])

  const clearCanvas = () => {
    setStrokes([])
    setCurrentStroke([])
  }

  const addSpace = () => {
    setTextInput(prev => prev + ' ')
    onText(textInput + ' ')
  }

  const backspace = () => {
    const newText = textInput.slice(0, -1)
    setTextInput(newText)
    onText(newText)
  }

  const cycleMode = () => {
    setMode(m => m === 'alpha' ? 'num' : m === 'num' ? 'sym' : 'alpha')
  }

  return (
    <div className="bg-gradient-to-b from-[#6b7d56] to-[#5a6d46] p-2 rounded-t-lg">
      {/* Text Preview */}
      <div className="h-5 bg-[#9ead86] rounded mb-1 px-2 flex items-center overflow-hidden">
        <span className="text-[10px] text-gray-800 font-mono truncate">
          {textInput || '|'}
        </span>
      </div>

      {/* Canvas */}
      <div className="flex gap-1">
        <canvas
          ref={canvasRef}
          width={canvasWidth}
          height={canvasHeight}
          className="bg-[#8a9d72] rounded border border-[#5a6d46] cursor-crosshair touch-none"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
      </div>

      {/* Controls */}
      <div className="flex gap-1 mt-1">
        <button
          onClick={cycleMode}
          className={`flex-1 py-1 text-[8px] rounded ${
            mode === 'alpha' ? 'bg-[#4a5d36] text-white' : 'bg-[#7a8d62]'
          }`}
        >
          ABC
        </button>
        <button
          onClick={cycleMode}
          className={`flex-1 py-1 text-[8px] rounded ${
            mode === 'num' ? 'bg-[#4a5d36] text-white' : 'bg-[#7a8d62]'
          }`}
        >
          123
        </button>
        <button
          onClick={cycleMode}
          className={`flex-1 py-1 text-[8px] rounded ${
            mode === 'sym' ? 'bg-[#4a5d36] text-white' : 'bg-[#7a8d62]'
          }`}
        >
          !@#
        </button>
        <button
          onClick={addSpace}
          className="flex-1 py-1 text-[8px] bg-[#7a8d62] rounded"
        >
          Space
        </button>
        <button
          onClick={backspace}
          className="flex-1 py-1 text-[8px] bg-[#7a8d62] rounded"
        >
          ⌫
        </button>
        <button
          onClick={clearCanvas}
          className="flex-1 py-1 text-[8px] bg-[#7a8d62] rounded"
        >
          Clear
        </button>
      </div>
    </div>
  )
}
