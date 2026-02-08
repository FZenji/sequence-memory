'use client';

import { useState, useCallback, useEffect, useRef } from 'react';

export type GamePhase = 'idle' | 'countdown' | 'showing' | 'input' | 'gameover';

export interface GameState {
  phase: GamePhase;
  sequence: number[];
  userInput: number[];
  score: number;
  highScore: number;
  highlightedButton: number | null;
  countdownValue: number;
}

const HIGH_SCORE_KEY = 'sequence-memory-highscore';

interface UseGameStateOptions {
  gridSize: number;
  speedMs: number;
  onSequenceComplete?: () => void;
  onGameOver?: (score: number) => void;
}

export function useGameState(options: UseGameStateOptions) {
  const { gridSize, speedMs, onSequenceComplete, onGameOver } = options;
  const totalButtons = gridSize * gridSize;

  const [state, setState] = useState<GameState>({
    phase: 'idle',
    sequence: [],
    userInput: [],
    score: 0,
    highScore: 0,
    highlightedButton: null,
    countdownValue: 3,
  });

  const showingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load high score on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(HIGH_SCORE_KEY);
      if (stored) {
        setState(prev => ({ ...prev, highScore: parseInt(stored, 10) || 0 }));
      }
    }
  }, []);

  // Save high score when it changes
  const saveHighScore = useCallback((score: number) => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(HIGH_SCORE_KEY, score.toString());
    }
  }, []);

  // Generate a random button index not equal to the last one (for variety)
  const generateNextButton = useCallback((currentSequence: number[]): number => {
    let next: number;
    do {
      next = Math.floor(Math.random() * totalButtons);
    } while (currentSequence.length > 0 && next === currentSequence[currentSequence.length - 1]);
    return next;
  }, [totalButtons]);

  // Clear all timeouts
  const clearAllTimeouts = useCallback(() => {
    if (showingTimeoutRef.current) {
      clearTimeout(showingTimeoutRef.current);
      showingTimeoutRef.current = null;
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
  }, []);

  // Show the sequence one button at a time
  const showSequence = useCallback((sequence: number[], index: number = 0) => {
    if (index >= sequence.length) {
      // Done showing, switch to input phase
      setState(prev => ({ ...prev, phase: 'input', highlightedButton: null }));
      onSequenceComplete?.();
      return;
    }

    // Highlight current button
    setState(prev => ({ ...prev, highlightedButton: sequence[index] }));

    // Wait, then clear highlight
    showingTimeoutRef.current = setTimeout(() => {
      setState(prev => ({ ...prev, highlightedButton: null }));

      // Brief pause before next button
      showingTimeoutRef.current = setTimeout(() => {
        showSequence(sequence, index + 1);
      }, speedMs * 0.3);
    }, speedMs);
  }, [speedMs, onSequenceComplete]);

  // Start a new round (add to sequence and show it)
  const startNewRound = useCallback((currentSequence: number[]) => {
    const newButton = generateNextButton(currentSequence);
    const newSequence = [...currentSequence, newButton];

    setState(prev => ({
      ...prev,
      phase: 'showing',
      sequence: newSequence,
      userInput: [],
    }));

    // Small delay before showing the sequence
    showingTimeoutRef.current = setTimeout(() => {
      showSequence(newSequence);
    }, 500);
  }, [generateNextButton, showSequence]);

  // Handle countdown
  const startCountdown = useCallback(() => {
    setState(prev => ({
      ...prev,
      phase: 'countdown',
      countdownValue: 3,
      sequence: [],
      userInput: [],
      score: 0,
    }));

    let count = 3;
    countdownIntervalRef.current = setInterval(() => {
      count -= 1;
      if (count <= 0) {
        clearInterval(countdownIntervalRef.current!);
        countdownIntervalRef.current = null;
        // Start the first round
        startNewRound([]);
      } else {
        setState(prev => ({ ...prev, countdownValue: count }));
      }
    }, 1000);
  }, [startNewRound]);

  // Start the game
  const startGame = useCallback(() => {
    clearAllTimeouts();
    startCountdown();
  }, [clearAllTimeouts, startCountdown]);

  // Handle user button press
  const handleButtonPress = useCallback((buttonIndex: number) => {
    if (state.phase !== 'input') return;

    const newUserInput = [...state.userInput, buttonIndex];
    const expectedIndex = state.userInput.length;
    const expectedButton = state.sequence[expectedIndex];

    if (buttonIndex !== expectedButton) {
      // Wrong button - game over
      const finalScore = state.score;
      const newHighScore = Math.max(finalScore, state.highScore);

      if (newHighScore > state.highScore) {
        saveHighScore(newHighScore);
      }

      setState(prev => ({
        ...prev,
        phase: 'gameover',
        highScore: newHighScore,
      }));

      onGameOver?.(finalScore);
      return;
    }

    // Correct button
    if (newUserInput.length === state.sequence.length) {
      // Completed the sequence - score a point and start next round
      const newScore = state.score + 1;
      setState(prev => ({
        ...prev,
        userInput: newUserInput,
        score: newScore,
      }));

      // Start next round after a brief pause
      showingTimeoutRef.current = setTimeout(() => {
        startNewRound(state.sequence);
      }, 800);
    } else {
      // More buttons to press
      setState(prev => ({
        ...prev,
        userInput: newUserInput,
      }));
    }
  }, [state.phase, state.userInput, state.sequence, state.score, state.highScore, saveHighScore, startNewRound, onGameOver]);

  // Reset to idle state
  const resetGame = useCallback(() => {
    clearAllTimeouts();
    setState(prev => ({
      ...prev,
      phase: 'idle',
      sequence: [],
      userInput: [],
      score: 0,
      highlightedButton: null,
      countdownValue: 3,
    }));
  }, [clearAllTimeouts]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      clearAllTimeouts();
    };
  }, [clearAllTimeouts]);

  return {
    ...state,
    startGame,
    handleButtonPress,
    resetGame,
    isShowingSequence: state.phase === 'showing',
    isAcceptingInput: state.phase === 'input',
  };
}
