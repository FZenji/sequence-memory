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

// High scores are stored per grid size
const getHighScoreKey = (gridSize: number) => `sequence-memory-highscore-${gridSize}x${gridSize}`;

interface UseGameStateOptions {
  gridSize: number;
  speedMs: number;
  soundEnabled: boolean;
  highlightColor: string;
  onSequenceComplete?: () => void;
  onGameOver?: (score: number) => void;
}

// Audio context for generating tones
let audioContext: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioContext) {
    audioContext = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  }
  return audioContext;
}

// Generate a tone for a button (each button has a unique frequency)
function playTone(buttonIndex: number, gridSize: number, highlightColor: string) {
  try {
    const ctx = getAudioContext();
    
    // Resume audio context if suspended (required for some browsers)
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    // Calculate frequency based on button index (pentatonic scale for pleasant sounds)
    const baseFreq = 261.63; // C4
    const pentatonicRatios = [1, 1.125, 1.25, 1.5, 1.667, 2, 2.25, 2.5, 3]; // Extended pentatonic
    const totalButtons = gridSize * gridSize;
    const ratioIndex = Math.floor((buttonIndex / totalButtons) * pentatonicRatios.length);
    const frequency = baseFreq * pentatonicRatios[Math.min(ratioIndex, pentatonicRatios.length - 1)];

    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

    // Envelope for a nice sound
    gainNode.gain.setValueAtTime(0, ctx.currentTime);
    gainNode.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.3);
  } catch (error) {
    console.error('Error playing tone:', error);
  }
}

function playErrorTone() {
  try {
    const ctx = getAudioContext();
    
    if (ctx.state === 'suspended') {
      ctx.resume();
    }

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = 'sawtooth';
    oscillator.frequency.setValueAtTime(150, ctx.currentTime);
    oscillator.frequency.linearRampToValueAtTime(80, ctx.currentTime + 0.3);

    gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(ctx.currentTime);
    oscillator.stop(ctx.currentTime + 0.4);
  } catch (error) {
    console.error('Error playing error tone:', error);
  }
}

export function useGameState(options: UseGameStateOptions) {
  const { gridSize, speedMs, soundEnabled, highlightColor, onSequenceComplete, onGameOver } = options;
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
  const currentGridSizeRef = useRef(gridSize);

  // Update grid size ref when it changes
  useEffect(() => {
    currentGridSizeRef.current = gridSize;
  }, [gridSize]);

  // Load high score on mount and when grid size changes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const key = getHighScoreKey(gridSize);
      const stored = localStorage.getItem(key);
      if (stored) {
        setState(prev => ({ ...prev, highScore: parseInt(stored, 10) || 0 }));
      } else {
        setState(prev => ({ ...prev, highScore: 0 }));
      }
    }
  }, [gridSize]);

  // Save high score when it changes
  const saveHighScore = useCallback((score: number, forGridSize: number) => {
    if (typeof window !== 'undefined') {
      const key = getHighScoreKey(forGridSize);
      localStorage.setItem(key, score.toString());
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

    // Highlight current button and play sound
    const buttonIndex = sequence[index];
    setState(prev => ({ ...prev, highlightedButton: buttonIndex }));
    
    if (soundEnabled) {
      playTone(buttonIndex, currentGridSizeRef.current, highlightColor);
    }

    // Wait, then clear highlight
    showingTimeoutRef.current = setTimeout(() => {
      setState(prev => ({ ...prev, highlightedButton: null }));

      // Brief pause before next button
      showingTimeoutRef.current = setTimeout(() => {
        showSequence(sequence, index + 1);
      }, speedMs * 0.3);
    }, speedMs);
  }, [speedMs, soundEnabled, highlightColor, onSequenceComplete]);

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

    // Play sound for user press
    if (soundEnabled) {
      playTone(buttonIndex, currentGridSizeRef.current, highlightColor);
    }

    const newUserInput = [...state.userInput, buttonIndex];
    const expectedIndex = state.userInput.length;
    const expectedButton = state.sequence[expectedIndex];

    if (buttonIndex !== expectedButton) {
      // Wrong button - game over
      if (soundEnabled) {
        setTimeout(() => playErrorTone(), 100);
      }
      
      const finalScore = state.score;
      const currentGridSize = currentGridSizeRef.current;
      const newHighScore = Math.max(finalScore, state.highScore);

      if (newHighScore > state.highScore) {
        saveHighScore(newHighScore, currentGridSize);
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
  }, [state.phase, state.userInput, state.sequence, state.score, state.highScore, soundEnabled, highlightColor, saveHighScore, startNewRound, onGameOver]);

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
