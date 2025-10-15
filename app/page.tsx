'use client'

import { useState } from 'react'
import WhackAMoleGame from '@/components/games/WhackAMoleGame'
import ReactionTimeGame from '@/components/games/ReactionTimeGame'
import ColorSpotterGame from '@/components/games/ColorSpotterGame'
import SimonGame from '@/components/games/SimonGame'

type ActiveGame = 'home' | 'whack-a-mole' | 'reaction-time' | 'color-spotter' | 'simon'

export default function Home() {
  const [activeGame, setActiveGame] = useState<ActiveGame>('home')

  console.log('Current active game:', activeGame)

  const handleGameSelect = (game: ActiveGame) => {
    console.log('Selecting game:', game)
    setActiveGame(game)
  }

  const handleBackToHome = () => {
    console.log('Returning to home')
    setActiveGame('home')
  }

  // Render specific game components
  if (activeGame === 'whack-a-mole') {
    return <WhackAMoleGame onBack={handleBackToHome} />
  }

  if (activeGame === 'reaction-time') {
    return <ReactionTimeGame onBack={handleBackToHome} />
  }

  if (activeGame === 'color-spotter') {
    return <ColorSpotterGame onBack={handleBackToHome} />
  }

  if (activeGame === 'simon') {
    return <SimonGame onBack={handleBackToHome} />
  }

  // Home page
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#043915] via-[#2a5530] to-[#4C763B] p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 pt-8">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 bg-gradient-to-r from-[#FFFD8F] via-[#B0CE88] to-[#FFFD8F] bg-clip-text text-transparent" data-macaly="main-title">
            🎮 Mini Arcade Vault
          </h1>
          <p className="text-xl text-[#B0CE88] font-medium" data-macaly="subtitle">
            Choose your challenge and test your skills!
          </p>
        </div>

        {/* Game Grid - 2x2 layout with 5th card centered below */}
        <div className="max-w-4xl mx-auto">
          {/* Top 4 games in 2x2 grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-6">
            {/* Game 1: Whack-a-Mole */}
            <button
              onClick={() => handleGameSelect('whack-a-mole')}
              className="group relative bg-gradient-to-br from-[#4C763B]/30 to-[#B0CE88]/20 backdrop-blur-sm border border-[#B0CE88]/40 rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-[#FFFD8F]/30 text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFFD8F]/10 to-[#B0CE88]/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4" data-macaly="game1-icon">🐹</div>
                <h2 className="text-2xl font-bold text-white mb-2" data-macaly="game1-title">Whack-a-Mole</h2>
                <p className="text-[#B0CE88] text-sm mb-4" data-macaly="game1-description">
                  Quick reflexes needed! Hit the moles before they disappear.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[#FFFD8F] font-semibold">60s Challenge</span>
                  <div className="w-8 h-8 bg-[#4C763B] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">▶</span>
                  </div>
                </div>
              </div>
            </button>

            {/* Game 2: Reaction Time */}
            <button
              onClick={() => handleGameSelect('reaction-time')}
              className="group relative bg-gradient-to-br from-[#4C763B]/30 to-[#B0CE88]/20 backdrop-blur-sm border border-[#B0CE88]/40 rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-[#FFFD8F]/30 text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFFD8F]/10 to-[#B0CE88]/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4" data-macaly="game2-icon">⚡</div>
                <h2 className="text-2xl font-bold text-white mb-2" data-macaly="game2-title">Reaction Tester</h2>
                <p className="text-[#B0CE88] text-sm mb-4" data-macaly="game2-description">
                  Test your lightning-fast reflexes with the bulb grid challenge.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[#FFFD8F] font-semibold">Speed Test</span>
                  <div className="w-8 h-8 bg-[#4C763B] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">▶</span>
                  </div>
                </div>
              </div>
            </button>

            {/* Game 3: Color Spotter */}
            <button
              onClick={() => handleGameSelect('color-spotter')}
              className="group relative bg-gradient-to-br from-[#4C763B]/30 to-[#B0CE88]/20 backdrop-blur-sm border border-[#B0CE88]/40 rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-[#FFFD8F]/30 text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFFD8F]/10 to-[#B0CE88]/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4" data-macaly="game3-icon">🎨</div>
                <h2 className="text-2xl font-bold text-white mb-2" data-macaly="game3-title">Color Spotter</h2>
                <p className="text-[#B0CE88] text-sm mb-4" data-macaly="game3-description">
                  Find the different colored box before time runs out!
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[#FFFD8F] font-semibold">Visual Challenge</span>
                  <div className="w-8 h-8 bg-[#4C763B] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">▶</span>
                  </div>
                </div>
              </div>
            </button>

            {/* Game 4: Simon Memory */}
            <button
              onClick={() => handleGameSelect('simon')}
              className="group relative bg-gradient-to-br from-[#4C763B]/30 to-[#B0CE88]/20 backdrop-blur-sm border border-[#B0CE88]/40 rounded-2xl p-6 hover:scale-105 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-[#FFFD8F]/30 text-left"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[#FFFD8F]/10 to-[#B0CE88]/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4" data-macaly="game4-icon">🧠</div>
                <h2 className="text-2xl font-bold text-white mb-2" data-macaly="game4-title">Simon Memory</h2>
                <p className="text-[#B0CE88] text-sm mb-4" data-macaly="game4-description">
                  Test your memory with the classic color sequence game.
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-[#FFFD8F] font-semibold">Memory Test</span>
                  <div className="w-8 h-8 bg-[#4C763B] rounded-full flex items-center justify-center">
                    <span className="text-white font-bold">▶</span>
                  </div>
                </div>
              </div>
            </button>
          </div>

          {/* 5th card centered below */}
          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              <div className="group relative bg-gradient-to-br from-[#043915]/60 to-[#2a5530]/40 backdrop-blur-sm border border-[#4C763B]/30 rounded-2xl p-6 opacity-60 hover:opacity-80 transition-all duration-300">
                <div className="relative z-10">
                  <div className="text-4xl mb-4 animate-pulse" data-macaly="coming-soon-icon">🎲</div>
                  <h2 className="text-2xl font-bold text-[#B0CE88] mb-2" data-macaly="coming-soon-title">Coming Soon...</h2>
                  <p className="text-[#4C763B] text-sm mb-4" data-macaly="coming-soon-description">
                    Another epic challenge is being crafted!
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-[#4C763B] font-semibold">Mystery Game #2</span>
                    <div className="w-8 h-8 bg-[#043915] rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-[#B0CE88] rounded-full animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 pb-8">
          <p className="text-[#B0CE88]" data-macaly="footer-text">
            Built with ❤️ for arcade game enthusiasts
          </p>
        </div>
      </div>
    </div>
  );
}