import { useState, useEffect, useCallback } from 'react'
import { RefreshCw } from 'lucide-react'

interface CaptchaProps {
  onVerify: (value: string) => void
  error?: string
}

function generateCaptchaText(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789'
  let result = ''
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

function CaptchaCanvas({ text }: { text: string }) {
  const canvasRef = useCallback(
    (canvas: HTMLCanvasElement | null) => {
      if (!canvas) return
      const ctx = canvas.getContext('2d')
      if (!ctx) return

      const width = 200
      const height = 60
      canvas.width = width
      canvas.height = height

      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, width, height)
      gradient.addColorStop(0, '#e8f4f8')
      gradient.addColorStop(0.5, '#f0f7fa')
      gradient.addColorStop(1, '#e6f0f5')
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, width, height)

      // Noise lines
      for (let i = 0; i < 5; i++) {
        ctx.beginPath()
        ctx.strokeStyle = `rgba(${Math.random() * 100 + 100}, ${Math.random() * 100 + 100}, ${Math.random() * 100 + 150}, 0.3)`
        ctx.lineWidth = 1
        ctx.moveTo(Math.random() * width, Math.random() * height)
        ctx.bezierCurveTo(
          Math.random() * width, Math.random() * height,
          Math.random() * width, Math.random() * height,
          Math.random() * width, Math.random() * height
        )
        ctx.stroke()
      }

      // Noise dots
      for (let i = 0; i < 50; i++) {
        ctx.fillStyle = `rgba(${Math.random() * 200}, ${Math.random() * 200}, ${Math.random() * 200}, 0.4)`
        ctx.beginPath()
        ctx.arc(Math.random() * width, Math.random() * height, 1, 0, Math.PI * 2)
        ctx.fill()
      }

      // Text
      const colors = ['#006699', '#00809d', '#005580', '#004466', '#00334d']
      const fonts = ['bold', 'italic']
      const sizes = [22, 24, 26, 28]

      text.split('').forEach((char, i) => {
        ctx.save()
        ctx.font = `${fonts[i % 2]} ${sizes[i % 3]}px 'Courier New', monospace`
        ctx.fillStyle = colors[i % colors.length]
        ctx.translate(25 + i * 28, 35 + (Math.random() - 0.5) * 15)
        ctx.rotate((Math.random() - 0.5) * 0.3)
        ctx.fillText(char, 0, 0)
        ctx.restore()
      })
    },
    [text]
  )

  return (
    <canvas
      ref={canvasRef}
      className="rounded-lg border-2 border-gray-200"
      style={{ width: 200, height: 60 }}
    />
  )
}

export function Captcha({ onVerify, error }: CaptchaProps) {
  const [captchaText, setCaptchaText] = useState(() => generateCaptchaText())
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    onVerify(inputValue)
  }, [inputValue, onVerify])

  const refresh = () => {
    const newText = generateCaptchaText()
    setCaptchaText(newText)
    setInputValue('')
    onVerify('')
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <CaptchaCanvas text={captchaText} />
        <button
          type="button"
          onClick={refresh}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors text-gray-500 hover:text-primary-500"
          title="Refresh captcha"
        >
          <RefreshCw className="h-5 w-5" />
        </button>
      </div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter the text shown above"
        maxLength={10}
        autoComplete="off"
        className={`
          w-full rounded-lg border-2 bg-white px-4 py-2.5 text-sm
          transition-all duration-200 outline-none
          ${error
            ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
            : 'border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100'
          }
          placeholder:text-gray-400
        `}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  )
}
