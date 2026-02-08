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

  const gridStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
    gap: '12px',
    width: '100%',
    maxWidth: `${gridSize * 100 + (gridSize - 1) * 12}px`,
  };

  return (
    <div style={gridStyle} className="mx-auto">
      {Array.from({ length: totalButtons }, (_, index) => {
        const isHighlighted = highlightedButton === index;

        return (
          <button
            key={index}
            className={`grid-button ${isHighlighted ? 'highlight' : ''}`}
            style={{
              '--button-highlight': highlightColor,
              minHeight: '80px',
            } as CSSProperties}
            disabled={disabled}
            onClick={() => onButtonPress(index)}
            aria-label={`Button ${index + 1}`}
          >
            {isHighlighted && (
              <span className="absolute inset-0 flex items-center justify-center">
                <span
                  className="w-4 h-4 rounded-full animate-ping"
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
