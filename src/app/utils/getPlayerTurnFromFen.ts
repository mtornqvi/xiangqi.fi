/**
 * Extracts whose turn it is to move from a FEN string.
 * @param fen - The FEN string representing the board state.
 * @returns A single character indicating the player's turn ('w' for white, 'b' for black).
 */

export type TurnToMove = "w" | "b";

export function getPlayerTurnFromFen(fen: string): TurnToMove | null {
    // Split the FEN string into parts
    const parts = fen.split(" ");

    if (parts.length < 2) {
        console.error("Invalid FEN string: Missing turn information.");
        return null;
    }
    
    // The second part of the FEN string indicates whose turn it is
    const turn = parts[1];
    if (turn !== "w" && turn !== "b") {
      console.error(`Invalid turn information in FEN string: "${turn}"`);
      return null;
    }

    return turn;
}

