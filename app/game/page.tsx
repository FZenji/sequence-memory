'use client';

import { useRouter } from 'next/navigation';
import { useState, useCallback, useEffect } from 'react';
import { useGameState } from '@/hooks/useGameState';
import { useSettings } from '@/hooks/useSettings';
import GameGrid from '@/components/GameGrid';
import Countdown from '@/components/Countdown';
import GameOverModal from '@/components/GameOverModal';
import Link from 'next/link';

export default function GamePage() {
  const router = useRouter();
  const { settings, isLoaded, getSpeedMs, getHighlightColor } = useSettings();
  const [showCountdown, setShowCountdown] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);

  const {
    phase,
    score,
    highScore,
    highlightedButton,
    startGame,
    handleButtonPress,
    resetGame,
  } = useGameState({
    gridSize: settings.gridSize,
    speedMs: getSpeedMs(),
  });

  // Start countdown when navigating to game
  const handleCountdownComplete = useCallback(() => {
    setShowCountdown(false);
    setGameStarted(true);
    startGame();
  }, [startGame]);

  // Handle play again
  const handlePlayAgain = useCallback(() => {
    resetGame();
    setShowCountdown(true);
    setGameStarted(false);
  }, [resetGame]);

  // Handle main menu
  const handleMainMenu = useCallback(() => {
    router.push('/');
  }, [router]);

  // Start countdown after a brief delay once settings are loaded
  useEffect(() => {
    if (isLoaded && !gameStarted) {
      setShowCountdown(true);
    }
  }, [isLoaded, gameStarted]);

  // Calculate if it's a new high score
  const isNewHighScore = phase === 'gameover' && score === highScore && score > 0;

  if (!isLoaded) {
    return (
      <main className="min-h-screen bg-gradient-animated flex items-center justify-center">
        <div className="text-white/60">Loading...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-animated relative overflow-hidden">
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 p-4 md:p-6 flex justify-between items-center z-20">
        <Link href="/" className="nav-link text-lg">
          ← Back
        </Link>
        <div className="glass-card px-4 py-2 text-center">
          <span className="text-white/60 text-sm">Score</span>
          <span className="score-display ml-2 text-2xl">{score}</span>
        </div>
      </nav>

      {/* Game content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-8">
        <div className="glass-card p-6 md:p-10 w-full max-w-md">
          <div className="text-center mb-6">
            <h2 className="text-xl text-white/60 mb-1">
              {phase === 'showing' && 'Watch carefully...'}
              {phase === 'input' && 'Your turn!'}
              {phase === 'idle' && 'Get Ready'}
              {phase === 'countdown' && 'Starting...'}
            </h2>
            {phase === 'input' && (
              <p className="text-white/40 text-sm">
                Sequence length: {score + 1}
              </p>
            )}
          </div>

          <GameGrid
            gridSize={settings.gridSize}
            highlightedButton={highlightedButton}
            disabled={phase !== 'input'}
            onButtonPress={handleButtonPress}
            highlightColor={getHighlightColor()}
          />

          <div className="mt-6 text-center">
            <p className="text-white/30 text-sm">
              High Score: {highScore}
            </p>
          </div>
        </div>
      </div>

      {/* Countdown overlay */}
      {showCountdown && <Countdown onComplete={handleCountdownComplete} />}

      {/* Game over modal */}
      {phase === 'gameover' && (
        <GameOverModal
          score={score}
          highScore={highScore}
          isNewHighScore={isNewHighScore}
          onPlayAgain={handlePlayAgain}
          onMainMenu={handleMainMenu}
        />
      )}
    </main>
  );
}
