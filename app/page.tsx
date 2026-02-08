import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-animated relative overflow-hidden">
      {/* Background orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4">
        {/* Navigation */}
        <nav className="absolute top-0 left-0 right-0 p-6 flex justify-end">
          <Link href="/options" className="nav-link text-lg">
            Options
          </Link>
        </nav>

        {/* Hero */}
        <div className="glass-card p-8 md:p-12 max-w-lg w-full text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            Sequence
          </h1>
          <p className="text-xl md:text-2xl text-white/60 mb-2">Memory Game</p>
          <p className="text-white/40 mb-8 max-w-sm mx-auto">
            Watch the pattern, repeat the sequence. How far can you go?
          </p>

          <Link href="/game">
            <button className="btn-primary text-lg px-8 py-4 w-full md:w-auto">
              Start Game
            </button>
          </Link>

          <div className="mt-8 pt-6 border-t border-white/10">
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
        <footer className="absolute bottom-0 left-0 right-0 p-6 text-center text-white/30 text-sm">
          Built with Next.js
        </footer>
      </div>
    </main>
  );
}
