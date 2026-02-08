import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-animated relative overflow-hidden">
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8">
        {/* Hero */}
        <div className="glass-card p-6 md:p-12 max-w-lg w-full text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 pb-1 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight">
            Sequence
          </h1>
          <p className="text-xl md:text-2xl text-white/60 mb-2">Memory Game</p>
          <p className="text-white/40 mb-8 max-w-sm mx-auto">
            Watch the pattern, repeat the sequence. How far can you go?
          </p>

          {/* Buttons stacked: Start Game then Options */}
          <div className="flex flex-col gap-3 mb-8">
            <Link href="/game">
              <button className="btn-primary text-lg px-8 py-4 w-full">
                Start Game
              </button>
            </Link>
            <Link href="/options">
              <button className="glass-button px-6 py-3 w-full text-white/80 hover:text-white">
                Options
              </button>
            </Link>
          </div>

          <div className="pt-6 border-t border-white/10">
            <h3 className="text-white/60 font-medium mb-3">How to Play</h3>
            <ol className="text-white/40 text-sm space-y-2 text-left max-w-xs mx-auto">
              <li className="flex gap-2">
                <span className="text-cyan-400 font-bold">1.</span>
                Watch the highlighted button carefully
              </li>
              <li className="flex gap-2">
                <span className="text-cyan-400 font-bold">2.</span>
                Click the same button to repeat it
              </li>
              <li className="flex gap-2">
                <span className="text-cyan-400 font-bold">3.</span>
                Each round adds one more to the sequence
              </li>
              <li className="flex gap-2">
                <span className="text-cyan-400 font-bold">4.</span>
                One wrong click and it&apos;s game over!
              </li>
            </ol>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-white/30 text-sm">
          Developed by Henry Tolenaar
        </footer>
      </div>
    </main>
  );
}
