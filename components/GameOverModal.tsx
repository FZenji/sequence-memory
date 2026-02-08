'use client';

interface GameOverModalProps {
  score: number;
  highScore: number;
  isNewHighScore: boolean;
  onPlayAgain: () => void;
  onMainMenu: () => void;
  gridSize: number;
}

export default function GameOverModal({
  score,
  highScore,
  isNewHighScore,
  onPlayAgain,
  onMainMenu,
  gridSize,
}: GameOverModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center modal-overlay p-4">
      <div className="glass-card p-6 md:p-12 max-w-md w-full text-center">
        <h2 className="text-2xl md:text-4xl font-bold mb-2">Game Over</h2>

        {isNewHighScore && (
          <div className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold text-sm mb-4 animate-pulse">
            🎉 New High Score!
          </div>
        )}

        <div className="my-6 md:my-8">
          <p className="text-white/60 text-base md:text-lg mb-2">Your Score</p>
          <p className="score-display text-5xl md:text-6xl">{score}</p>
        </div>

        <div className="mb-6 md:mb-8">
          <p className="text-white/40 text-xs md:text-sm">
            High Score ({gridSize}×{gridSize})
          </p>
          <p className="text-xl md:text-2xl font-semibold text-white/80">{highScore}</p>
        </div>

        <div className="flex flex-col gap-3">
          <button onClick={onPlayAgain} className="btn-primary w-full">
            Play Again
          </button>
          <button
            onClick={onMainMenu}
            className="glass-button px-6 py-3 text-white/80 hover:text-white"
          >
            Main Menu
          </button>
        </div>
      </div>
    </div>
  );
}
