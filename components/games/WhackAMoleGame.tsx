'use client'

import { useState, useEffect, useCallback } from 'react'
import Image from 'next/image'

interface WhackAMoleGameProps {
  onBack: () => void
}

type Difficulty = 'easy' | 'medium' | 'hard'

const difficultySettings = {
  easy: { duration: 5000, label: 'Easy', color: 'bg-green-500' },
  medium: { duration: 3000, label: 'Medium', color: 'bg-yellow-500' },
  hard: { duration: 1000, label: 'Hard', color: 'bg-red-500' }
}

export default function WhackAMoleGame({ onBack }: WhackAMoleGameProps) {
  const [gameState, setGameState] = useState<'menu' | 'playing' | 'finished'>('menu')
  const [difficulty, setDifficulty] = useState<Difficulty>('easy')
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(60)
  const [activeMole, setActiveMole] = useState<number | null>(null)
  const [moleTimeout, setMoleTimeout] = useState<NodeJS.Timeout | null>(null)
  const [recentlyHit, setRecentlyHit] = useState<number | null>(null)
  const [gameStarted, setGameStarted] = useState(false)

  console.log('WhackAMole game state:', gameState, 'Score:', score, 'Active mole:', activeMole)

  const spawnMole = useCallback(() => {
    if (gameState !== 'playing') {
      console.log('Game not playing, not spawning mole')
      return
    }

    const randomHole = Math.floor(Math.random() * 9)
    console.log('Spawning mole in hole:', randomHole)
    setActiveMole(randomHole)

    const timeout = setTimeout(() => {
      console.log('Mole timeout - removing mole from hole:', randomHole)
      setActiveMole(null)
    }, difficultySettings[difficulty].duration)

    setMoleTimeout(timeout)
  }, [gameState, difficulty])

  // Mole spawning effect
  useEffect(() => {
    if (gameState === 'playing' && gameStarted) {
      console.log('Starting mole spawning loop')
      
      const spawnLoop = () => {
        if (gameState !== 'playing') return
        
        spawnMole()
        
        // Schedule next spawn
        const nextDelay = Math.random() * 1000 + 500
        setTimeout(spawnLoop, nextDelay + difficultySettings[difficulty].duration)
      }
      
      // Start first mole after 1 second
      const initialTimeout = setTimeout(spawnLoop, 1000)
      
      return () => {
        clearTimeout(initialTimeout)
        if (moleTimeout) clearTimeout(moleTimeout)
      }
    }
  }, [gameState, gameStarted, difficulty, spawnMole, moleTimeout])

  const startGame = () => {
    console.log('Starting game with difficulty:', difficulty)
    setGameState('playing')
    setScore(0)
    setTimeLeft(60)
    setActiveMole(null)
    setRecentlyHit(null)
    setGameStarted(true)
  }

  const hitMole = (holeIndex: number) => {
    console.log('Clicked hole:', holeIndex, 'Active mole:', activeMole)
    if (activeMole === holeIndex) {
      console.log('Mole hit! Score increased')
      setScore(prev => prev + 1)
      setRecentlyHit(holeIndex)
      setActiveMole(null)
      if (moleTimeout) {
        clearTimeout(moleTimeout)
        setMoleTimeout(null)
      }
      // Clear hit feedback after short delay
      setTimeout(() => setRecentlyHit(null), 300)
    }
  }

  const resetGame = () => {
    console.log('Resetting game')
    setGameState('menu')
    setScore(0)
    setTimeLeft(60)
    setActiveMole(null)
    setRecentlyHit(null)
    setGameStarted(false)
    if (moleTimeout) {
      clearTimeout(moleTimeout)
    }
  }

  // Game timer
  useEffect(() => {
    if (gameState === 'playing') {
      console.log('Starting countdown timer, time left:', timeLeft)
      
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          const newTime = prev - 1;
          console.log('Countdown:', newTime);
          
          if (newTime <= 0) {
            console.log('Time up! Ending game...');
            setGameState('finished');
            setActiveMole(null);
            setRecentlyHit(null);
            setGameStarted(false);
            // Clear any active mole timeout
            if (moleTimeout) {
              clearTimeout(moleTimeout);
            }
            return 0;
          }
          
          return newTime;
        });
      }, 1000);
      
      return () => {
        console.log('Clearing countdown timer');
        clearInterval(timer);
      };
    }
  }, [gameState]); // Only depend on gameState to avoid recreating timer

  if (gameState === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#043915] via-[#2a5530] to-[#4C763B] p-4 flex items-center justify-center">
        <div className="bg-[#043915]/40 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full border border-[#B0CE88]/30">
          <button 
            onClick={onBack}
            className="mb-6 text-white hover:text-[#FFFD8F] transition-colors flex items-center gap-2"
          >
            ← Back to Games
          </button>
          
          <div className="text-center mb-8">
            <div className="mb-4 flex justify-center" data-macaly="mole-icon">
              <Image
                src="/mole-hole.jpg"
                alt="Mole"
                width={80}
                height={80}
                className="rounded-full"
              />
            </div>
            <h1 className="text-4xl font-bold text-white mb-2" data-macaly="game-title">Whack-a-Mole</h1>
            <p className="text-[#B0CE88]" data-macaly="game-subtitle">Choose your difficulty level</p>
          </div>

          <div className="space-y-4 mb-8">
            {(Object.entries(difficultySettings) as [Difficulty, typeof difficultySettings.easy][]).map(([key, setting]) => (
              <button
                key={key}
                onClick={() => setDifficulty(key)}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  difficulty === key 
                    ? 'border-[#FFFD8F] bg-[#4C763B]/30 text-white' 
                    : 'border-[#B0CE88]/30 bg-[#043915]/20 text-[#B0CE88] hover:border-[#FFFD8F]/50'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{setting.label}</span>
                  <span className="text-sm">Mole shows for {setting.duration}ms</span>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-[#4C763B] to-[#B0CE88] hover:from-[#B0CE88] hover:to-[#FFFD8F] text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Start Game!
          </button>
        </div>
      </div>
    )
  }

  if (gameState === 'playing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#043915] via-[#2a5530] to-[#4C763B] p-4">
        <div className="max-w-2xl mx-auto">
          {/* Game HUD */}
          <div className="flex justify-between items-center mb-8 bg-[#043915]/40 backdrop-blur-lg rounded-2xl p-4 border border-[#B0CE88]/30">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{score}</div>
              <div className="text-[#B0CE88] text-sm">Score</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{timeLeft}s</div>
              <div className="text-[#B0CE88] text-sm">Time Left</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-[#FFFD8F]">{difficultySettings[difficulty].label}</div>
              <div className="text-[#B0CE88] text-sm">Difficulty</div>
            </div>
          </div>

          {/* Game Grid */}
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
            {Array.from({ length: 9 }).map((_, index) => (
              <button
                key={index}
                onClick={() => hitMole(index)}
                className={`aspect-square bg-gradient-to-br from-amber-900 to-amber-800 rounded-2xl border-4 border-amber-700 relative overflow-hidden hover:scale-105 transition-transform duration-150 shadow-lg ${
                  recentlyHit === index ? 'ring-4 ring-green-400 scale-110' : ''
                }`}
              >
                {/* Hole */}
                <div className="absolute inset-4 bg-black rounded-full border-2 border-amber-900 shadow-inner">
                  {/* Debug info */}
                  <div className="absolute top-1 left-1 text-xs text-white z-10">{index}</div>
                  
                  {/* Mole */}
                  {activeMole === index && (
                    <div className="absolute inset-0 flex items-center justify-center animate-bounce">
                      <div className="relative w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                        {/* Fallback emoji */}
                        <span className="text-2xl">🐹</span>
                        {/* Image overlay */}
                        <Image
                          src="/mole-hole.jpg"
                          alt="Mole"
                          width={48}
                          height={48}
                          className="absolute inset-0 rounded-full object-cover"
                          priority
                          onError={(e) => {
                            console.error('Image failed to load:', e);
                          }}
                          onLoad={() => console.log('Image loaded successfully')}
                        />
                      </div>
                    </div>
                  )}
                  {/* Hit feedback */}
                  {recentlyHit === index && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-green-400 text-2xl font-bold animate-ping">+1</div>
                    </div>
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="text-center mt-8">
            <button
              onClick={resetGame}
              className="bg-red-600 hover:bg-red-500 text-white font-semibold py-2 px-6 rounded-xl transition-colors"
            >
              Quit Game
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Game finished
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#043915] via-[#4C763B] to-[#B0CE88] p-4 flex items-center justify-center">
      <div className="bg-[#043915]/40 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full border border-[#B0CE88]/30 text-center">
        <div className="text-6xl mb-4">🎉</div>
        <h2 className="text-3xl font-bold text-white mb-4">Game Over!</h2>
        <div className="text-6xl font-bold text-[#FFFD8F] mb-2">{score}</div>
        <p className="text-[#B0CE88] mb-6">Final Score</p>
        
        <div className="space-y-4">
          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-[#4C763B] to-[#B0CE88] hover:from-[#B0CE88] hover:to-[#FFFD8F] text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105"
          >
            Play Again
          </button>
          <button
            onClick={resetGame}
            className="w-full bg-[#043915]/60 hover:bg-[#043915]/80 text-white font-semibold py-3 px-6 rounded-xl transition-colors border border-[#B0CE88]/30"
          >
            Back to Menu
          </button>
        </div>
      </div>
    </div>
  )
}