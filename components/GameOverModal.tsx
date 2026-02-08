'use client';

interface GameOverModalProps {
  score: number;
  highScore: number;
  isNewHighScore: boolean;
  onPlayAgain: () => void;
  onMainMenu: () => void;
}

export default function GameOverModal({
  score,
  highScore,
  isNewHighScore,
  onPlayAgain,
  onMainMenu,
}: GameOverModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center modal-overlay">
      <div className="glass-card p-8 md:p-12 max-w-md w-full mx-4 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Game Over</h2>

        {isNewHighScore && (
          <div className="inline-block px-4 py-1 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-semibold text-sm mb-4 animate-pulse">
            🎉 New High Score!
          </div>
        )}

        <div className="my-8">
          <p className="text-white/60 text-lg mb-2">Your Score</p>
          <p className="score-display text-6xl">{score}</p>
        </div>

        <div className="mb-8">
          <p className="text-white/40 text-sm">High Score</p>
          <p className="text-2xl font-semibold text-white/80">{highScore}</p>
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
