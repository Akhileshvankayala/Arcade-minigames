'use client'

import { useState, useEffect, useCallback } from 'react'

interface ColorSpotterGameProps {
  onBack: () => void
}

type Difficulty = 'easy' | 'medium' | 'hard'
type GameState = 'menu' | 'playing' | 'gameOver'

const difficultySettings = {
  easy: { gridSize: 3, label: 'Easy (3x3)' },
  medium: { gridSize: 4, label: 'Medium (4x4)' },
  hard: { gridSize: 5, label: 'Hard (5x5)' }
}

export default function ColorSpotterGame({ onBack }: ColorSpotterGameProps) {
  const [gameState, setGameState] = useState<GameState>('menu')
  const [difficulty, setDifficulty] = useState<Difficulty>('easy')
  const [level, setLevel] = useState(1)
  const [timeLeft, setTimeLeft] = useState(10)
  const [colors, setColors] = useState<string[]>([])
  const [differentColorIndex, setDifferentColorIndex] = useState<number | null>(null)

  console.log('ColorSpotter game state:', gameState, 'Level:', level, 'Different color index:', differentColorIndex)

  const generateRandomColor = () => {
    const hue = Math.floor(Math.random() * 360)
    const saturation = Math.floor(Math.random() * 50) + 50 // 50-100%
    const lightness = Math.floor(Math.random() * 40) + 30 // 30-70%
    return { hue, saturation, lightness }
  }

  const generateColors = useCallback(() => {
    const gridSize = difficultySettings[difficulty].gridSize
    const totalBoxes = gridSize * gridSize
    
    // Generate base color
    const baseColor = generateRandomColor()
    
    // Calculate color difference based on level (gets smaller as level increases)
    const maxDifference = Math.max(5, 50 - level * 2) // Starts at 50, decreases by 2 each level, minimum 5
    const hueDifference = Math.floor(Math.random() * maxDifference) + 5
    
    // Create different color
    const differentColor = {
      ...baseColor,
      hue: (baseColor.hue + hueDifference) % 360
    }
    
    console.log('Generated colors - Base:', baseColor, 'Different:', differentColor, 'Difference:', hueDifference)
    
    // Create colors array
    const newColors = Array(totalBoxes).fill(null).map(() => 
      `hsl(${baseColor.hue}, ${baseColor.saturation}%, ${baseColor.lightness}%)`
    )
    
    // Place different color in random position
    const randomIndex = Math.floor(Math.random() * totalBoxes)
    newColors[randomIndex] = `hsl(${differentColor.hue}, ${differentColor.saturation}%, ${differentColor.lightness}%)`
    
    setColors(newColors)
    setDifferentColorIndex(randomIndex)
  }, [difficulty, level])

  const startGame = () => {
    console.log('Starting color spotter game with difficulty:', difficulty)
    setGameState('playing')
    setLevel(1)
    setTimeLeft(10)
    generateColors()
  }

  const handleBoxClick = (index: number) => {
    console.log('Box clicked:', index, 'Different color index:', differentColorIndex)
    
    if (index === differentColorIndex) {
      console.log('Correct! Advancing to level:', level + 1)
      // Correct choice - advance to next level
      const nextLevel = level + 1
      setLevel(nextLevel)
      
      // Set time based on level
      const newTime = nextLevel <= 10 ? 10 : 5
      setTimeLeft(newTime)
      
      // Generate new colors for next level
      setTimeout(() => {
        generateColors()
      }, 500) // Small delay for visual feedback
    } else {
      console.log('Wrong choice - game over')
      // Wrong choice - game over
      setGameState('gameOver')
    }
  }

  const resetGame = () => {
    console.log('Resetting color spotter game')
    setGameState('menu')
    setLevel(1)
    setTimeLeft(10)
    setColors([])
    setDifferentColorIndex(null)
  }

  // Timer effect
  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0) {
      const timer = setTimeout(() => {
        setTimeLeft(prev => prev - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else if (gameState === 'playing' && timeLeft === 0) {
      console.log('Time up - game over')
      setGameState('gameOver')
    }
  }, [gameState, timeLeft])

  // Generate colors when level changes
  useEffect(() => {
    if (gameState === 'playing') {
      generateColors()
    }
  }, [gameState, generateColors])

  if (gameState === 'menu') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-900 via-purple-900 to-indigo-900 p-4 flex items-center justify-center">
        <div className="bg-black/30 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full border border-white/20">
          <button 
            onClick={onBack}
            className="mb-6 text-white hover:text-pink-400 transition-colors flex items-center gap-2"
          >
            ← Back to Games
          </button>
          
          <div className="text-center mb-8">
            <div className="text-6xl mb-4" data-macaly="color-icon">🎨</div>
            <h1 className="text-4xl font-bold text-white mb-2" data-macaly="color-title">Color Spotter</h1>
            <p className="text-pink-200 mb-6" data-macaly="color-subtitle">Find the different colored box!</p>
            
            <div className="bg-pink-500/20 rounded-xl p-4 mb-6 border border-pink-400/30">
              <h3 className="text-white font-semibold mb-2">Rules:</h3>
              <ul className="text-pink-200 text-sm space-y-1 text-left">
                <li>• Find the box with a different color</li>
                <li>• Levels 1-10: 10 seconds each</li>
                <li>• Level 11+: 5 seconds each</li>
                <li>• Colors get more similar as you progress</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 mb-8">
            {(Object.entries(difficultySettings) as [Difficulty, typeof difficultySettings.easy][]).map(([key, setting]) => (
              <button
                key={key}
                onClick={() => setDifficulty(key)}
                className={`w-full p-4 rounded-xl border-2 transition-all ${
                  difficulty === key 
                    ? 'border-pink-400 bg-pink-500/20 text-white' 
                    : 'border-white/20 bg-white/5 text-gray-300 hover:border-pink-300'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{setting.label}</span>
                  <span className="text-sm">{setting.gridSize}×{setting.gridSize} grid</span>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 text-white font-bold py-4 px-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Start Challenge!
          </button>
        </div>
      </div>
    )
  }

  if (gameState === 'playing') {
    const gridSize = difficultySettings[difficulty].gridSize
    
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-900 via-purple-900 to-indigo-900 p-4">
        <div className="max-w-2xl mx-auto">
          {/* Game HUD */}
          <div className="flex justify-between items-center mb-8 bg-black/30 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{level}</div>
              <div className="text-pink-200 text-sm">Level</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{timeLeft}s</div>
              <div className="text-pink-200 text-sm">Time Left</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-pink-400">{difficultySettings[difficulty].label}</div>
              <div className="text-pink-200 text-sm">Grid Size</div>
            </div>
          </div>

          {/* Game Grid */}
          <div 
            className={`grid gap-2 max-w-lg mx-auto`}
            style={{
              gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
              aspectRatio: '1'
            }}
          >
            {colors.map((color, index) => (
              <button
                key={index}
                onClick={() => handleBoxClick(index)}
                className="aspect-square rounded-lg border-2 border-white/20 hover:scale-105 transition-all duration-200 hover:border-white/40"
                style={{ backgroundColor: color }}
              >
              </button>
            ))}
          </div>

          <div className="text-center mt-8">
            <p className="text-pink-200 mb-4">Find the box with a different color!</p>
            <button
              onClick={resetGame}
              className="bg-red-500 hover:bg-red-400 text-white font-semibold py-2 px-6 rounded-xl transition-colors"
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
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-orange-900 to-yellow-900 p-4 flex items-center justify-center">
      <div className="bg-black/30 backdrop-blur-lg rounded-3xl p-8 max-w-md w-full border border-white/20 text-center">
        <div className="text-6xl mb-4">🎯</div>
        <h2 className="text-3xl font-bold text-white mb-4">Game Over!</h2>
        
        <div className="mb-6">
          <div className="text-5xl font-bold text-orange-400 mb-2">{level}</div>
          <p className="text-orange-200">Levels Completed</p>
          
          <div className="mt-4 text-sm text-gray-300">
            {level === 1 && "Keep practicing! 💪"}
            {level > 1 && level <= 5 && "Good effort! 👍"}
            {level > 5 && level <= 10 && "Great job! 🌟"}
            {level > 10 && level <= 15 && "Excellent eye for detail! ⭐"}
            {level > 15 && "Color master! 🏆"}
          </div>
        </div>
        
        <div className="space-y-4">
          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-400 hover:to-purple-400 text-white font-bold py-3 px-6 rounded-xl transition-all duration-300 hover:scale-105"
          >
            Play Again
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