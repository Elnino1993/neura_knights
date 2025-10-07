"use client"

import { useEffect, useState } from "react"

export function PixelLoadingScreen() {
  const [dots, setDots] = useState("")
  const [currentFile, setCurrentFile] = useState(0)

  const loadingFiles = [
    "game_database.json",
    "ai_models.dat",
    "user_preferences.cfg",
    "neural_network.bin",
    "release_calendar.json",
    "prediction_engine.sys",
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."))
    }, 500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFile((prev) => (prev + 1) % loadingFiles.length)
    }, 1500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Pixel art forest background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/pixel-forest-bg.jpg')",
          imageRendering: "pixelated",
        }}
      />

      {/* Dark overlay for better text readability */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-12">
        <div className="relative">
          <div className="pixel-title-container">
            <h1 className="pixel-title text-5xl md:text-7xl font-bold text-center text-[#f59e0b]">
              Neura
              <br />
              Knights
            </h1>
            {/* Sparkles */}
            <div className="absolute -top-4 -left-4 w-4 h-4 bg-yellow-300 pixel-sparkle animate-sparkle" />
            <div
              className="absolute -top-2 -right-6 w-3 h-3 bg-yellow-200 pixel-sparkle animate-sparkle"
              style={{ animationDelay: "0.5s" }}
            />
            <div
              className="absolute -bottom-4 left-8 w-3 h-3 bg-yellow-300 pixel-sparkle animate-sparkle"
              style={{ animationDelay: "1s" }}
            />
            <div
              className="absolute -bottom-2 -right-4 w-4 h-4 bg-yellow-200 pixel-sparkle animate-sparkle"
              style={{ animationDelay: "1.5s" }}
            />
          </div>
        </div>

        {/* Spinning sword loader */}
        <div className="relative w-32 h-32">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="pixel-sword animate-spin-slow">
              {/* Sword blade */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-16 bg-gradient-to-b from-gray-300 via-gray-200 to-gray-300 pixel-border" />
              {/* Sword guard */}
              <div className="absolute top-16 left-1/2 -translate-x-1/2 w-12 h-3 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 pixel-border" />
              {/* Sword handle */}
              <div className="absolute top-[4.5rem] left-1/2 -translate-x-1/2 w-4 h-10 bg-gradient-to-b from-amber-700 via-amber-600 to-amber-700 pixel-border" />
              {/* Sword pommel */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-4 bg-gradient-to-b from-amber-600 to-amber-700 rounded-sm pixel-border" />
            </div>
          </div>
          {/* Glow effect */}
          <div className="absolute inset-0 bg-yellow-400/20 rounded-full blur-xl animate-pulse" />
        </div>

        <div className="flex flex-col items-center gap-4">
          <p className="pixel-text text-xl md:text-2xl font-bold text-white tracking-wider">LOADING{dots}</p>
        </div>

        <div className="w-64 md:w-80 h-8 bg-[#2d3561] pixel-border relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#86efac] via-[#4ade80] to-[#22c55e] animate-progress pixel-border-inner" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="pixel-text text-[10px] md:text-xs font-bold text-[#86efac] drop-shadow-lg z-10 font-mono">
              {loadingFiles[currentFile]}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
