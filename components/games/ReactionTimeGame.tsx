'use client'

import { useState, useEffect, useCallback } from 'react'

interface ReactionTimeGameProps {
  onBack: () => void
}

type GameState = 'menu' | 'countdown' | 'waiting' | 'active' | 'result' | 'early'

export default function ReactionTimeGame({ onBack }: ReactionTimeGameProps) {
  const [gameState, setGameState] = useState<GameState>('menu')
  const [activeBulb, setActiveBulb] = useState<number | null>(null)
  const [reactionTime, setReactionTime] = useState<number | null>(null)
  const [startTime, setStartTime] = useState<number | null>(null)
  const [countdown, setCountdown] = useState(3)

  console.log('ReactionTime game state:', gameState, 'Active bulb:', activeBulb, 'Reaction time:', reactionTime)

  const startGame = useCallback(() => {
    console.log('Starting reaction time game')
    setGameState('countdown')
    setCountdown(3)
    setActiveBulb(null)
    setReactionTime(null)
    setStartTime(null)
  }, [])

  const handleBulbClick = useCallback((bulbIndex: number) => {
    console.log('Bulb clicked:', bulbIndex, 'Game state:', gameState, 'Active bulb:', activeBulb)
    
    if (gameState === 'waiting') {
      console.log('Early click detected')
      setGameState('early')
      return
    }

    if (gameState === 'active' && activeBulb === bulbIndex && startTime) {
      const endTime = Date.now()
      const reaction = endTime - startTime
      console.log('Successful reaction time:', reaction, 'ms')
      setReactionTime(reaction)
      setGameState('result')
      setActiveBulb(null)
    }
  }, [gameState, activeBulb, startTime])

  const resetGame = () => {
    console.log('Resetting reaction time game')
    setGameState('menu')
    setActiveBulb(null)
    setReactionTime(null)
    setStartTime(null)
    setCountdown(3)
  }

  // Countdown effect
  useEffect(() => {
    if (gameState === 'countdown' && countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(prev => prev - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (gameState === 'countdown' && countdown === 0) {
      console.log('Countdown finished, entering waiting state')
      setGameState('waiting')
      
      // Random delay before showing bulb (2-5 seconds)
      const delay = Math.random() * 3000 + 2000
      console.log('Will activate bulb in', delay, 'ms')
      
      setTimeout(() => {
        const randomBulb = Math.floor(Math.random() * 20)
        console.log('Activating bulb:', randomBulb)
        setActiveBulb(randomBulb)
        setStartTime(Date.now())
        setGameState('active')
      }, delay)
    }
  }, [gameState, countdown])

  if (gameState === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-4 flex items-center justify-center">
        <div className="bg-black/30 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full border border-white/20">
          <button 
            onClick={onBack}
            className="mb-6 text-white hover:text-blue-400 transition-colors flex items-center gap-2"
          >
            ← Back to Games
          </button>
          
          <div className="text-center mb-8">
            <div className="text-6xl mb-4" data-macaly="reaction-icon">⚡</div>
            <h1 className="text-4xl font-bold text-white mb-2" data-macaly="reaction-title">Reaction Tester</h1>
            <p className="text-blue-200 mb-6" data-macaly="reaction-subtitle">Test your lightning-fast reflexes!</p>
            
            <div className="bg-blue-500/20 rounded-xl p-4 mb-6 border border-blue-400/30">
              <h3 className="text-white font-semibold mb-2">How to Play:</h3>
              <ul className="text-blue-200 text-sm space-y-1 text-left">
                <li>• Wait for the countdown</li>
                <li>• Watch for one bulb to light up</li>
                <li>• Click it as fast as possible!</li>
                <li>• Don't click too early or you'll fail</li>
              </ul>
            </div>
          </div>

          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Start Test!
          </button>
        </div>
      </div>
    )
  }

  if (gameState === 'countdown') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-4 flex items-center justify-center">
        <div className="text-center">
          <div className="text-8xl font-bold text-white mb-4 animate-pulse">
            {countdown}
          </div>
          <p className="text-2xl text-blue-200">Get ready...</p>
        </div>
      </div>
    )
  }

  if (gameState === 'waiting' || gameState === 'active') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900 p-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-white mb-2">
              {gameState === 'waiting' ? 'Wait for it...' : 'CLICK THE LIGHT!'}
            </h2>
            <p className="text-blue-200">
              {gameState === 'waiting' ? 'One bulb will light up soon' : 'Click as fast as you can!'}
            </p>
          </div>

          {/* Bulb Grid - 4 rows x 5 columns */}
          <div className="grid grid-cols-5 gap-4 max-w-2xl mx-auto">
            {Array.from({ length: 20 }).map((_, index) => (
              <button
                key={index}
                onClick={() => handleBulbClick(index)}
                className={`aspect-square rounded-full border-4 transition-all duration-200 ${
                  activeBulb === index
                    ? 'bg-yellow-400 border-yellow-300 shadow-lg shadow-yellow-400/50 scale-110'
                    : 'bg-gray-700 border-gray-600 hover:bg-gray-600'
                }`}
              >
                {activeBulb === index && (
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-yellow-300 to-yellow-500 animate-pulse">
                    <div className="w-full h-full rounded-full bg-white/30"></div>
                  </div>
                )}
              </button>
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={resetGame}
              className="bg-red-500 hover:bg-red-400 text-white font-semibold py-2 px-6 rounded-xl transition-colors"
            >
              Cancel Test
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (gameState === 'early') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-900 via-red-800 to-orange-900 p-4 flex items-center justify-center">
        <div className="bg-black/30 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full border border-white/20 text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-3xl font-bold text-white mb-4">Too Soon!</h2>
          <p className="text-red-200 mb-6">You clicked before the bulb lit up. Wait for the light!</p>
          
          <div className="space-y-4">
            <button
              onClick={startGame}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105"
            >
              Try Again
            </button>
            <button
              onClick={resetGame}
              className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl transition-colors border border-white/20"
            >
              Back to Menu
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Result state
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-900 via-emerald-900 to-teal-900 p-4 flex items-center justify-center">
      <div className="bg-black/30 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full border border-white/20 text-center">
        <div className="text-6xl mb-4">🎯</div>
        <h2 className="text-3xl font-bold text-white mb-4">Great Reflexes!</h2>
        
        <div className="mb-6">
          <div className="text-5xl font-bold text-green-400 mb-2">
            {reactionTime}ms
          </div>
          <p className="text-green-200">Your reaction time</p>
          
          <div className="mt-4 text-sm text-gray-300">
            {reactionTime && reactionTime < 200 && "Lightning fast! 🚀"}
            {reactionTime && reactionTime >= 200 && reactionTime < 300 && "Excellent reflexes! ⭐"}
            {reactionTime && reactionTime >= 300 && reactionTime < 400 && "Good reaction time! 👍"}
            {reactionTime && reactionTime >= 400 && "Room for improvement! 💪"}
          </div>
        </div>
        
        <div className="space-y-4">
          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-400 hover:to-purple-400 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105"
          >
            Test Again
          </button>
          <button
            onClick={resetGame}
            className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-3 px-6 rounded-xl transition-colors border border-white/20"
          >
            Back to Menu
          </button>
        </div>
      </div>
    </div>
  )
}