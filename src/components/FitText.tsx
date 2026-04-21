import { useRef, useLayoutEffect, useState, useCallback } from 'react'

interface Props {
  children: string
  className?: string
}

export default function FitText({ children, className = '' }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const [fontSize, setFontSize] = useState(64)

  const fit = useCallback(() => {
    const container = containerRef.current
    const text = textRef.current
    if (!container || !text) return
    const containerWidth = container.offsetWidth
    let low = 10, high = 300
    while (low < high - 1) {
      const mid = Math.floor((low + high) / 2)
      text.style.fontSize = `${mid}px`
      if (text.scrollWidth <= containerWidth) low = mid
      else high = mid
    }
    setFontSize(low)
  }, [children])

  useLayoutEffect(() => {
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [fit])

  return (
    <div ref={containerRef} className="w-full overflow-hidden">
      <span
        ref={textRef}
        style={{ fontSize, display: 'block', whiteSpace: 'nowrap', lineHeight: 1.1 }}
        className={className}
      >
        {children}
      </span>
    </div>
  )
}
