/**
 * Helper function to map a FEN character to its corresponding piece code.
 * Lowercase letters correspond to black pieces, and uppercase letters correspond to red pieces.
 * @param pieceChar - The FEN character to look up (e.g., 'r', 'R').
 * @returns The piece code (e.g., 'br' for black rook or 'rr' for red rook) or null if invalid.
 */
export const lookUpPiece = (pieceChar: string): string | null => {
    if (!pieceChar) return null;
  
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
  
    // Check for black pieces (lowercase)
    if (pieceChar.toLowerCase() === pieceChar) {
      return blackPieces[pieceChar] ?? null;
    }
  
    // Check for red pieces (uppercase)
    if (pieceChar.toUpperCase() === pieceChar) {
      return redPieces[pieceChar] ?? null;
    }
  
    return null; // Return null if the character is invalid
  };
  