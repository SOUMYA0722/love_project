'use client'

import { useEffect, useState } from 'react'

export default function FloatingHearts() {
  const [mounted, setMounted] = useState(false)

  // ✅ Only allow rendering on client
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    const createFloatingHeart = () => {
      const heart = document.createElement('div')

      const left = Math.random() * window.innerWidth
      const duration = Math.random() * 3 + 2
      const size = Math.random() * 20 + 10
      const delay = Math.random() * 5

      const hearts = ['💗', '💕', '💖', '💞', '🧸']
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)]

      heart.style.cssText = `
        position: fixed;
        left: ${left}px;
        bottom: -50px;
        font-size: ${size}px;
        opacity: 0.6;
        pointer-events: none;
        animation: floatUp ${duration}s ease-in forwards;
        animation-delay: ${delay}s;
        z-index: 10;
      `

      document.body.appendChild(heart)

      setTimeout(() => heart.remove(), (duration + delay) * 1000)
    }

    const interval = setInterval(createFloatingHeart, 2000)

    for (let i = 0; i < 5; i++) {
      setTimeout(createFloatingHeart, i * 400)
    }

    return () => clearInterval(interval)
  }, [mounted])

  // ✅ Render nothing on server
  if (!mounted) return null

  return (
    <style>{`
      @keyframes floatUp {
        to {
          transform: translateY(-120vh);
          opacity: 0;
        }
      }
    `}</style>
  )
}
