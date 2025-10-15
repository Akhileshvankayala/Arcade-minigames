'use client'

import { useState, useEffect, useCallback } from 'react'

interface SimonGameProps {
  onBack: () => void
}

type GameState = 'menu' | 'playing' | 'showing' | 'input' | 'gameOver'
type Color = 'blue' | 'green' | 'red' | 'yellow'

const colorSettings = {
  blue: { 
    bg: 'bg-blue-500', 
    activeBg: 'bg-blue-300', 
    shadow: 'shadow-blue-400/50',
    border: 'border-blue-400'
  },
  green: { 
    bg: 'bg-green-500', 
    activeBg: 'bg-green-300', 
    shadow: 'shadow-green-400/50',
    border: 'border-green-400'
  },
  red: { 
    bg: 'bg-red-500', 
    activeBg: 'bg-red-300', 
    shadow: 'shadow-red-400/50',
    border: 'border-red-400'
  },
  yellow: { 
    bg: 'bg-yellow-500', 
    activeBg: 'bg-yellow-300', 
    shadow: 'shadow-yellow-400/50',
    border: 'border-yellow-400'
  }
}

export default function SimonGame({ onBack }: SimonGameProps) {
  const [gameState, setGameState] = useState<GameState>('menu')
  const [sequence, setSequence] = useState<Color[]>([])
  const [userInput, setUserInput] = useState<Color[]>([])
  const [level, setLevel] = useState(1)
  const [currentStep, setCurrentStep] = useState(0)
  const [activeColor, setActiveColor] = useState<Color | null>(null)
  const [isShowingSequence, setIsShowingSequence] = useState(false)
  const [userClickedColor, setUserClickedColor] = useState<Color | null>(null)

  console.log('Simon game state:', gameState, 'Level:', level, 'Sequence:', sequence, 'User input:', userInput)

  const colors: Color[] = ['blue', 'green', 'red', 'yellow']

  const playSound = (color: Color) => {
    try {
      console.log('Attempting to play sound for color:', color)
      const audio = new Audio(`/${color}.mp3`)
      audio.volume = 0.5 // Set volume to 50%
      audio.play().then(() => {
        console.log('Successfully played sound for:', color)
      }).catch(error => {
        console.error('Could not play sound for', color, ':', error)
      })
    } catch (error) {
      console.error('Sound creation error for', color, ':', error)
    }
  }

  const playWrongSound = () => {
    try {
      console.log('Playing wrong sound')
      const audio = new Audio('/wrong.mp3')
      audio.volume = 0.5
      audio.play().then(() => {
        console.log('Successfully played wrong sound')
      }).catch(error => {
        console.error('Could not play wrong sound:', error)
      })
    } catch (error) {
      console.error('Wrong sound creation error:', error)
    }
  }

  const generateNewColor = (): Color => {
    return colors[Math.floor(Math.random() * colors.length)]
  }

  const startGame = () => {
    console.log('Starting Simon game')
    const firstColor = generateNewColor()
    setSequence([firstColor])
    setUserInput([])
    setLevel(1)
    setCurrentStep(0)
    setActiveColor(null)
    setUserClickedColor(null)
    setGameState('showing')
    setIsShowingSequence(true)
  }

  const showSequence = useCallback(async () => {
    console.log('Showing sequence:', sequence)
    setIsShowingSequence(true)
    
    for (let i = 0; i < sequence.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 500)) // Delay between colors
      console.log('Setting activeColor to:', sequence[i])
      setActiveColor(sequence[i])
      playSound(sequence[i]) // Play sound when showing color
      console.log('Showing color:', sequence[i])
      
      await new Promise(resolve => setTimeout(resolve, 600)) // Color display duration
      console.log('Clearing activeColor')
      setActiveColor(null)
    }
    
    setIsShowingSequence(false)
    setGameState('input')
    console.log('Sequence shown, waiting for user input')
  }, [sequence])

  const handleColorClick = (color: Color) => {
    if (gameState !== 'input' || isShowingSequence) return

    console.log('User clicked color:', color, 'Expected:', sequence[userInput.length])
    console.log('Setting userClickedColor to:', color)
    
    // Show click animation and play sound
    setUserClickedColor(color)
    playSound(color)
    
    // Clear animation after short duration
    setTimeout(() => {
      console.log('Clearing userClickedColor')
      setUserClickedColor(null)
    }, 300)
    
    const newUserInput = [...userInput, color]
    setUserInput(newUserInput)

    // Check if the color is correct
    if (color === sequence[userInput.length]) {
      console.log('Correct color!')
      
      // Check if sequence is complete
      if (newUserInput.length === sequence.length) {
        console.log('Sequence complete! Advancing to next level')
        // Level complete - advance to next level
        const nextLevel = level + 1
        const newSequence = [...sequence, generateNewColor()]
        
        setLevel(nextLevel)
        setSequence(newSequence)
        setUserInput([])
        setGameState('showing')
        
        // Short delay before showing next sequence
        setTimeout(() => {
          setIsShowingSequence(true)
        }, 1000)
      }
    } else {
      console.log('Wrong color! Game over')
      // Play wrong sound and end game
      playWrongSound()
      setGameState('gameOver')
    }
  }

  const resetGame = () => {
    console.log('Resetting Simon game')
    setGameState('menu')
    setSequence([])
    setUserInput([])
    setLevel(1)
    setCurrentStep(0)
    setActiveColor(null)
    setUserClickedColor(null)
    setIsShowingSequence(false)
  }

  // Show sequence when game state changes to 'showing'
  useEffect(() => {
    if (gameState === 'showing') {
      showSequence()
    }
  }, [gameState, showSequence])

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
            <div className="text-6xl mb-4" data-macaly="simon-icon">🧠</div>
            <h1 className="text-4xl font-bold text-white mb-2" data-macaly="simon-title">Simon Memory</h1>
            <p className="text-[#B0CE88] mb-6" data-macaly="simon-subtitle">Repeat the color sequence!</p>
            
            <div className="bg-[#4C763B]/20 rounded-xl p-4 mb-6 border border-[#B0CE88]/30">
              <h3 className="text-white font-semibold mb-2">How to Play:</h3>
              <ul className="text-[#B0CE88] text-sm space-y-1 text-left">
                <li>• Watch the sequence of flashing colors</li>
                <li>• Click the colors in the same order</li>
                <li>• Each level adds one more color</li>
                <li>• One mistake and you're out!</li>
              </ul>
            </div>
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

  if (gameState === 'showing' || gameState === 'input') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#043915] via-[#2a5530] to-[#4C763B] p-4">
        <div className="max-w-2xl mx-auto">
          {/* Game HUD */}
          <div className="flex justify-center items-center mb-8 bg-[#043915]/40 backdrop-blur-lg rounded-2xl p-4 border border-[#B0CE88]/30">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">{level}</div>
              <div className="text-[#B0CE88] text-sm">Level</div>
            </div>
          </div>

          {/* Status Display */}
          <div className="text-center mb-8">
            <p className="text-2xl font-semibold text-white mb-2">
              {isShowingSequence ? 'Watch the sequence...' : 'Repeat the pattern!'}
            </p>
            <p className="text-[#B0CE88]">
              {isShowingSequence ? 'Memorize the colors' : `Step ${userInput.length + 1} of ${sequence.length}`}
            </p>
          </div>

          {/* Simon Game Board - 2x2 Grid */}
          <div className="grid grid-cols-2 gap-4 max-w-lg mx-auto mb-8">
            {colors.map((color) => {
              const isActive = activeColor === color || userClickedColor === color
              return (
                <button
                  key={color}
                  onClick={() => handleColorClick(color)}
                  disabled={isShowingSequence}
                  className={`aspect-square rounded-2xl border-4 transition-all duration-300 ${
                    isActive
                      ? `${colorSettings[color].activeBg} ${colorSettings[color].border} shadow-2xl ${colorSettings[color].shadow} scale-125 brightness-150` 
                      : `${colorSettings[color].bg} ${colorSettings[color].border} hover:scale-105 hover:shadow-lg ${colorSettings[color].shadow}`
                  } ${isShowingSequence ? 'cursor-not-allowed' : 'cursor-pointer hover:scale-105'}`}
                >
                  <div className="w-full h-full rounded-xl flex items-center justify-center">
                    <div className={`w-16 h-16 rounded-full ${
                      isActive ? 'bg-white/50 scale-125' : 'bg-white/10'
                    } transition-all duration-300`}></div>
                  </div>
                </button>
              )
            })}
          </div>

          <div className="text-center">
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

  // Game Over state
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#043915] via-[#4C763B] to-[#B0CE88] p-4 flex items-center justify-center">
      <div className="bg-[#043915]/40 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full border border-[#B0CE88]/30 text-center">
        <div className="text-6xl mb-4">🤯</div>
        <h2 className="text-3xl font-bold text-white mb-4">Oops!</h2>
        <p className="text-xl text-[#B0CE88] mb-4">You clicked the wrong color</p>
        
        <div className="mb-6">
          <div className="text-5xl font-bold text-[#FFFD8F] mb-2">{level}</div>
          <p className="text-[#B0CE88]">Final Level Reached</p>
          
          <div className="mt-4 text-sm text-[#B0CE88]">
            {level === 1 && "Keep practicing your memory! 🧠"}
            {level > 1 && level <= 5 && "Good memory skills! 👍"}
            {level > 5 && level <= 10 && "Impressive recall! 🌟"}
            {level > 10 && level <= 15 && "Memory master! ⭐"}
            {level > 15 && "Incredible brain power! 🏆"}
          </div>
        </div>
        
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