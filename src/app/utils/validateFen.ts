/**
 * Helper function to check if the provided FEN is valid for Chinese Chess.
 * @param fen The FEN string.
 * @returns True if the FEN is valid, false otherwise.
 */
export function isValidXiangqiFEN(fen: string | undefined | null): boolean {
    if (!fen) {
        return false;
    }

    // Split the FEN into parts
    const parts = fen.trim().split(' ');

    // Chinese Chess FEN should have 4 parts: piece placement, active color, halfmove clock, and fullmove number
    if (parts.length !== 4) {
        return false;
    }

    const [piecePlacement, activeColor, halfmoveClock, fullmoveNumber] = parts;

    // Validate piece placement
    const rows = piecePlacement.split('/');
    if (rows.length !== 10) { // Chinese Chess has a 10x9 board
        return false;
    }

    for (const row of rows) {
        let totalSquares = 0;
        for (const char of row) {
            if (/[1-9]/.test(char)) {
                totalSquares += parseInt(char, 10);
            } else if (/[rnbakcpRNBAKCP]/.test(char)) {
                totalSquares += 1;
            } else {
                return false; // Invalid character in piece placement
            }
        }

        if (totalSquares !== 9) { // Each row must have exactly 9 columns
            return false;
        }
    }

    // Validate active color
    if (!/^[rb]$/.test(activeColor)) { // 'r' for red, 'b' for black
        return false;
    }

    // Validate halfmove clock (non-negative integer)
    if (!/^[0-9]+$/.test(halfmoveClock)) {
        return false;
    }

    // Validate fullmove number (positive integer)
    if (!/^[1-9][0-9]*$/.test(fullmoveNumber)) {
        return false;
    }

    return true;
}