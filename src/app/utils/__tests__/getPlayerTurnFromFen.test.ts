import { describe, it, expect } from "vitest";
import { getPlayerTurnFromFen, TurnToMove } from "../getPlayerTurnFromFen";

describe("getPlayerTurnFromFen", () => {
  it("should return 'w' for white's turn", () => {
    const fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
    const result = getPlayerTurnFromFen(fen);
    expect(result).toBe<TurnToMove>("w");
  });

  it("should return 'b' for black's turn", () => {
    const fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR b KQkq - 0 1";
    const result = getPlayerTurnFromFen(fen);
    expect(result).toBe<TurnToMove>("b");
  });

  it("should return null for invalid FEN string with no turn information", () => {
    const fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR";
    const result = getPlayerTurnFromFen(fen);
    expect(result).toBeNull();
  });

  it("should return null for invalid turn information in FEN string", () => {
    const fen = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR x KQkq - 0 1";
    const result = getPlayerTurnFromFen(fen);
    expect(result).toBeNull();
  });
});