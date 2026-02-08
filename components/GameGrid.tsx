'use client';

import { CSSProperties } from 'react';

interface GameGridProps {
  gridSize: number;
  highlightedButton: number | null;
  disabled: boolean;
  onButtonPress: (index: number) => void;
  highlightColor?: string;
}

export default function GameGrid({
  gridSize,
  highlightedButton,
  disabled,
  onButtonPress,
  highlightColor = '#22d3ee',
}: GameGridProps) {
  const totalButtons = gridSize * gridSize;

  // Calculate responsive button size based on grid size
  const getButtonMinHeight = () => {
    switch (gridSize) {
      case 3: return 'clamp(70px, 20vw, 100px)';
      case 4: return 'clamp(55px, 16vw, 80px)';
      case 5: return 'clamp(45px, 13vw, 65px)';
      default: return 'clamp(60px, 18vw, 90px)';
    }
  };

  // Calculate gap based on grid size
  const getGap = () => {
    switch (gridSize) {
      case 3: return '12px';
      case 4: return '10px';
      case 5: return '8px';
      default: return '10px';
    }
  };

  const gridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
    gap: getGap(),
    width: '100%',
    maxWidth: '100%',
    aspectRatio: '1 / 1', // Force square grid
  };

  // Generate CSS color with alpha for glow effect
  const getGlowColor = (alpha: number) => {
    // Parse hex color and create rgba
    const hex = highlightColor.replace('#', '');
    const r = parseInt(hex.substring(0, 2), 16);
    const g = parseInt(hex.substring(2, 4), 16);
    const b = parseInt(hex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  return (
    <div style={gridStyle} className="mx-auto">
      {Array.from({ length: totalButtons }, (_, index) => {
        const isHighlighted = highlightedButton === index;

        const buttonStyle: CSSProperties = {
          minHeight: getButtonMinHeight(),
          backgroundColor: isHighlighted ? highlightColor : undefined,
          borderColor: isHighlighted ? highlightColor : undefined,
          boxShadow: isHighlighted
            ? `0 0 30px ${getGlowColor(0.6)}, 0 0 60px ${getGlowColor(0.3)}, inset 0 0 20px rgba(255, 255, 255, 0.2)`
            : undefined,
        };

        return (
          <button
            key={index}
            className={`grid-button ${isHighlighted ? 'highlight' : ''}`}
            style={buttonStyle}
            disabled={disabled}
            onClick={() => onButtonPress(index)}
            aria-label={`Button ${index + 1}`}
          >
            {/* Inner radial glow overlay */}
            {isHighlighted && (
              <span 
                className="absolute inset-0 rounded-xl"
                style={{
                  background: `radial-gradient(circle at center, ${highlightColor}, transparent 70%)`,
                  opacity: 0.8,
                }}
              />
            )}
            {/* Ping animation */}
            {isHighlighted && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span
                  className="w-3 h-3 md:w-4 md:h-4 rounded-full animate-ping"
                  style={{ backgroundColor: highlightColor }}
                />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
