import { TurnToMove } from "./getPlayerTurnFromFen";

const blackPieces: { [key: string]: string } = {
  r: "br", // Black rook
  n: "bn", // Black knight
  e: "bb", // Black bishop (e for elephant)
  a: "ba", // Black advisor
  k: "bk", // Black king
  c: "bc", // Black cannon
  p: "bp", // Black pawn
};

const redPieces: { [key: string]: string } = {
  R: "rr", // Red rook
  N: "rn", // Red knight
  E: "rb", // Red bishop (E for elephant)
  A: "ra", // Red advisor
  K: "rk", // Red king
  C: "rc", // Red cannon
  P: "rp", // Red pawn
};

// Overload signatures
export function lookUpPiece(pieceChar: string): string | null;
export function lookUpPiece(pieceChar: string, color: TurnToMove): string | null;

// Implementation
export function lookUpPiece(
  pieceChar: string,
  color?: TurnToMove
): string | null {
  if (!pieceChar) return null;

  if (color) {
    // Overloaded case with color
    if (color === "b") {
      return blackPieces[pieceChar] ?? null;
    }
    if (color === "w") {
      return redPieces[pieceChar] ?? null;
    }
  } else {
    // Overloaded case without color
    if (pieceChar.toLowerCase() === pieceChar) {
      return blackPieces[pieceChar] ?? null;
    }
    if (pieceChar.toUpperCase() === pieceChar) {
      return redPieces[pieceChar] ?? null;
    }
  }

  return null; // Return null if the character is invalid
}

export function isRookOrCannon(piece: string): boolean {
  return piece === "rr" || piece === "br" || piece === "rc" || piece === "bc";
}

export function isHorse(piece: string): boolean {
  return piece === "rn" || piece === "bn";
}

export function isElephant(piece: string): boolean {
  return piece === "rb" || piece === "bb";
}

export function isAdvisor(piece: string): boolean {
  return piece === "ra" || piece === "ba";
}

export function isKing(piece: string): boolean {
  return piece === "rk" || piece === "bk";
}

export function isPawn(piece: string): boolean {
  return piece === "rp" || piece === "bp";
}
