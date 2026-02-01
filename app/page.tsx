'use client'

import { useState, useEffect } from 'react'
import HeroSection from '@/components/HeroSection'
import MemoriesSection from '@/components/MemoriesSection'
import LoveLetterSection from '@/components/LoveLetterSection'
import ProposalSection from '@/components/ProposalSection'
import SuccessModal from '@/components/SuccessModal'
import FloatingHearts from '@/components/FloatingHearts'
import confetti from 'canvas-confetti'

export default function Home() {
  const [showSuccess, setShowSuccess] = useState(false)
  const [showFinalScreen, setShowFinalScreen] = useState(false)

  // 💖 HEART CONFETTI
  const shootHearts = () => {
    confetti({
      particleCount: 140,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#ff69b4', '#ffb6c1', '#ffc0cb']
    })
  }

  // 💕 YES CLICK HANDLER
  const handleYesClick = () => {
    setShowSuccess(true)
    shootHearts()
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 overflow-x-hidden">
      {/* Floating background hearts */}
      <FloatingHearts />

      {/* Music button */}
      <AudioPlayer />

      <HeroSection />
      <MemoriesSection />
      <LoveLetterSection />
      <ProposalSection onYesClick={handleYesClick} />

      {/* Popup Modal */}
      {showSuccess && (
        <SuccessModal
          onClose={() => {
            setShowSuccess(false)
            setShowFinalScreen(true)
          }}
        />
      )}

      {/* FINAL VALENTINE SCREEN */}
      {showFinalScreen && <FinalScreen />}

      <footer className="py-8 text-center bg-gradient-to-r from-pink-100 to-purple-100 border-t border-pink-200/50">
        <p className="text-lg text-purple-700 font-medium">
          Made with all my love for you 💕
        </p>
      </footer>
    </main>
  )
}

//
// 🎵 AUDIO PLAYER — TUM HI HO
//
function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null)

  useEffect(() => {
    const audioElement = new Audio('/tum-hi-ho.mp3')
    audioElement.loop = true
    audioElement.volume = 0.15
    setAudio(audioElement)

    return () => audioElement.pause()
  }, [])

  const toggleAudio = () => {
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play().catch(() => {})
      setIsPlaying(true)
    }
  }

  return (
    <button
      onClick={toggleAudio}
      className="fixed bottom-6 right-6 z-40 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full p-4 shadow-lg hover:scale-110 transition"
    >
      {isPlaying ? '🎵' : '🔇'}
    </button>
  )
}

//
// 💍 FINAL SCREEN
//
function FinalScreen() {
  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-pink-200 via-pink-100 to-purple-200 flex items-center justify-center">
      <div className="text-center p-8 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-bold text-pink-600">
          Yay! 💍
        </h1>

        <p className="mt-4 text-2xl text-gray-700">
          You’re officially my Valentine 💖
        </p>

        <p className="mt-6 text-lg text-gray-600">
          Happy 20 months, my kuchu-puchu prishu 🧸💕
        </p>

        <div className="mt-8 text-4xl animate-bounce">
          💗 💞 💖
        </div>
      </div>
    </div>
  )
}
