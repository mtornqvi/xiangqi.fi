import { describe, it, expect } from 'vitest';
import { parseMove } from '../parseMove';

// Sample test data
const validFEN = 'rnbakabnr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RNBAKABNR w - - 0 1';

describe('parseMove', () => {
  it('should return null for invalid FEN strings', () => {
    const invalidFEN = 'invalid fen';
    const move = 'C2=5';
    const result = parseMove(move, invalidFEN);
    expect(result).toBeNull();
  });

  it('should return null for invalid move strings', () => {
    const move = 'invalid';
    const result = parseMove(move, validFEN);
    expect(result).toBeNull();
  });

  it('should parse a valid rook move', () => {
    const move = 'C2=5';
    const result = parseMove(move, validFEN);

    expect(result).toEqual({
      piece: 'rook', // Adjust based on your `lookUpPiece` implementation
      startPosition: { x: 1, y: 9 }, // Adjust based on the FEN and move
      endPosition: { x: 4, y: 9 }, // Adjust based on the FEN and move
      turnToMove: 'w',
    });
  });

  // Add more tests for different move types (e.g., horse, elephant, king, etc.)
});