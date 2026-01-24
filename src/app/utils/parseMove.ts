/**
 * Helper function to parse a move. Move's validity is also checked.
 * @param move The move made by the player. Possibly move types:
 * Note: columns are calculated from right to left (for each player's perspective)
 * 1a. Rook/cannon move: e.g. 'C2=5' or 'R2=5' (move the chariot/rook from column 2 to column 5)
 * 1b. Rook/cannon move: e.g. 'C2+5' (move the chariot in column 2 forward 5 steps)
 * 1c. Rook/cannon movee: e.g. 'C2-5' (move the chariot in column 2 backward 5 steps)
 * 2a. Rook/cannon move, two same pieces in the same column: e.g. '+C=5' (move the forward chariot to column 5)
 * 2b. Rook/cannon move, Two same pieces in the same row: e.g. '-C2=5' (move the back chariot to column 5)
 * 3a. Horse move: e.g. 'H2+3' (move the horse from column 2 to column 3, advancing)
 * 3b. Horse move: e.g. 'H2-3' (move the horse from column 2 to column 3, retreating)
 * 4a. Elephant move: e.g. 'E3+5' (move the elephant from column 2 to column 3, advancing)
 * 4b. Elephant move: e.g. 'E3-5' (move the elephant from column 2 to column 3, retreating)
 * 5a. Advisor move: e.g. 'A4+5' (move the advisor from column 4 to column 5, advancing)
 * 5b. Advisor move: e.g. 'A4-5' (move the advisor from column 4 to column 5, retreating)
 * 6a. King move: e.g. 'K5+1' (move the general in column one step forward)
 * 6b. King move: e.g. 'K5-1' (move the general in column one step backward)
 * 6c. King move: e.g. 'K5=6' (move the general from column 5 to column 6)
 * 7a. Pawn move: e.g. 'P5+1' (move the soldier in column 5 one step forward)
 * 7b. Pawn move: e.g. 'P5=6' (move the soldier from column 5 to column 6, once it has crossed the river)
 * 7c. Pawn move: e.g. '11+1' (move the first soldier on column one one step forward)
 * 7d. Pawn move: e.g. '11=2' (move the first soldier on column one to column 2, once it has crossed the river)
 * @param fen The FEN string of the current board state
 * @returns AnalyzedMove, which contains : piece, startPosition, endPosition or null if the move is invalid.
 * 
 * Reference:
 * https://www.xqinenglish.com/index.php?option=com_content&view=article&id=1058:a-detailed-introduction-to-the-notation-system-in-xiangqi-chinese-chess&catid=110&Itemid=504&lang=en
 */

import { pieces } from '@/app/assets/pieces';
import { isValidXiangqiFEN } from './validateFen';
import { getPlayerTurnFromFen, TurnToMove } from './getPlayerTurnFromFen';
import { parseFen } from './parseFen';
import { isAdvisor, isElephant, isHorse, isKing, isPawn, isRookOrCannon, lookUpPiece } from './lookUpPiece';

// Absolute coordinates are used to represent the board. The origin (0, 0) is the top-left corner of the board 
// (starting position of the black rook). The x-axis is the horizontal axis, and the y-axis is the vertical axis.
// The x-axis increases from left to right, and the y-axis increases from top to bottom. This does not change on player's perspective.
interface Coordinates {
  x: number | null;
  y: number | null;
}

interface AnalyzedMove {
  // piece should be one of the pieces in the array pieces
  piece : typeof pieces[number] | null;
  startPosition: Coordinates;
  endPosition: Coordinates;
  turnToMove: TurnToMove | null;
}

export function parseMove(move: string, fen: string): AnalyzedMove | null {

  if (!isValidXiangqiFEN(fen)) {
    console.error('Invalid FEN string');
    return null;
  }

  const result: AnalyzedMove = {
    piece: null,
    startPosition: { x: null, y: null },
    endPosition: { x: null, y: null },
    turnToMove: null,
  };

  const firstChar = move.charAt(0);
  const secondChar = move.charAt(1);
  const thirdChar = move.charAt(2);
  const fourthChar = move.charAt(3);

  // boardgrid is a 2D array (9x10) representing the board state
  // null represents an empty square
  // the string represents the piece
  const boardGrid = parseFen(fen);

  const turnToMove = getPlayerTurnFromFen(fen);
  if (!turnToMove) {
    console.error('Invalid FEN string');
    return null;
  }
  result.turnToMove = turnToMove;
  const isRed = turnToMove === 'w';

  if (!move || move.length !== 4) {
      console.error('Invalid move string');
      return null;
  }

  // Phase 1
  // Extract the piece from the move string
  // Also check that there is only exactly one piece in the move string
  const foundPieces = pieces.filter(piece => move.includes(piece));
  let foundPiece = null;
  // Special case : first character and second character are both numbers, then it is a pawn move
  if (!isNaN(parseInt(firstChar)) && !isNaN(parseInt(secondChar))) {
    foundPiece = lookUpPiece('p', turnToMove);
    result.piece = foundPiece;
  }
  else if (foundPieces.length !== 1) {
    console.error('Invalid move string : pieces found : ', foundPieces.length);
    return null;
  }
  else {
    foundPiece = lookUpPiece(foundPieces[0]);
  }

  if (!foundPiece) {
    console.error('Invalid piece found in move string');
    return null;
  }
  result.piece = foundPiece;

  // Phase 2
  // Extract the start position from the move string
  // if the character is a number, it is the column number of the start position
  // note that the column number is calculated from right to left (for each player's perspective)
  if (!isNaN(parseInt(secondChar))) {
    result.startPosition.x = isRed ? 9 - parseInt(secondChar) : parseInt(secondChar);
    // Check if the piece in that column in the boardGrid exists, and store the y-coordinate
    // If the piece does not exist, return null
    // If the piece exists, store the y-coordinate
    const column = result.startPosition.x;
    let pieceFound = false;

    for (let row = 0; row < boardGrid.length; row++) {
      const cell = boardGrid[row][column];
      if (cell && cell === foundPiece ) {
        result.startPosition.y = row;
        pieceFound = true;
        break;
      }
    }

    if (!pieceFound) {
      console.error(`No ${result.piece} found in column ${column}`);
      return null;
    }
  } 
  // if the first character is plus, it means the piece is the forward piece
  else if (firstChar === '+') {
    // Search for a column in the boardGrid that contains two pieces of the same type
    // Take into account whose turn it is : in boardGrid pieces are marked like this : bp => black pawn, rp => red pawn
    // Record the starting position of the forward piece
    let forwardPieceFound = false;

    for (let col = 0; col < boardGrid[0].length; col++) {
      const matchingPieces = [];

      for (let row = 0; row < boardGrid.length; row++) {
        const cell = boardGrid[row][col];
        if (cell && cell === (isRed ? `r${foundPiece}` : `b${foundPiece}`)) {
          matchingPieces.push({ x: col, y: row });
        }
      }

      // If we found exactly two pieces of the same type in the column
      if (matchingPieces.length === 2) {
        // Determine which piece is forward based on the player's perspective
        result.startPosition = isRed
          ? matchingPieces[1] // Forward piece for red (higher y-coordinate)
          : matchingPieces[0]; // Forward piece for black (lower y-coordinate)

        forwardPieceFound = true;
        break;
      }
    }

    if (!forwardPieceFound) {
      console.error(`No forward ${result.piece} found for move`);
      return null;
    }
  }
  // if the first character is minus, it means the piece is the back piece
  else if (firstChar === '-') {
    // Search for a column in the boardGrid that contains two pieces of the same type
    // Take into account whose turn it is : in boardGrid pieces are marked like this : bp => black pawn, rp => red pawn
    // Record the starting position of the back piece
  
    let backPieceFound = false;

    for (let col = 0; col < boardGrid[0].length; col++) {
      const matchingPieces = [];

      for (let row = 0; row < boardGrid.length; row++) {
        const cell = boardGrid[row][col];
        if (cell && cell === (isRed ? `r${foundPiece}` : `b${foundPiece}`)) {
          matchingPieces.push({ x: col, y: row });
        }
      }

      // If we found exactly two pieces of the same type in the column
      if (matchingPieces.length === 2) {
        // Determine which piece is the back piece based on the player's perspective
        result.startPosition = isRed
          ? matchingPieces[0] // Back piece for red (lower y-coordinate)
          : matchingPieces[1]; // Back piece for black (higher y-coordinate)

        backPieceFound = true;
        break;
      }
    }
    if (!backPieceFound) {
      console.error(`No back ${result.piece} found for move`);
      return null;
    }
  }
  // If the first character is number, it's a pawn move
  else if (!isNaN(parseInt(firstChar))) {
    // First number denote the order of the pawn (1-5), counting from the opponent's side
    // Second number denote the column number of the pawn
    // Check if the piece in that column in the boardGrid exists, and store the y-coordinate
    const pawnOrder = parseInt(firstChar);
    const column = isRed ? 9 - parseInt(secondChar) : parseInt(secondChar);
    
    // Find all pawns in the specified column
    const pawnsInColumn = [];
    for (let row = 0; row < boardGrid.length; row++) {
        const cell = boardGrid[row][column];
        if (cell && cell === (isRed ? 'rp' : 'bp')) {
            pawnsInColumn.push({ x: column, y: row });
        }
    }

    // Validate the number of pawns in the column
    if (pawnsInColumn.length < pawnOrder) {
        console.error(`Invalid move: No ${pawnOrder}th pawn in column ${column}`);
        return null;
    }

    // Determine the start position based on the pawn order
    result.startPosition = isRed
        ? pawnsInColumn[pawnsInColumn.length - pawnOrder] // Red's pawns are ordered from bottom to top
        : pawnsInColumn[pawnOrder - 1]; // Black's pawns are ordered from top to bottom

    if (!result.startPosition) {
        console.error(`Invalid move: Unable to locate ${pawnOrder}th pawn in column ${column}`);
        return null;
    }
  }
  
  // Check that the piece and startPosition is determined by now
  if (result.piece === null || result.startPosition.x === null || result.startPosition.y === null) {
    console.error("Encountered unknown move string : ", move);
    return null;
  }

  // Phase 3
  // Determine the end position
  // Also check that own piece doesn't occupy that position already
  // In case it's rook/cannon move
  if (isRookOrCannon(result.piece)) {
      // "+" means moving forward, "-" means moving backward, "=" specifies a target column
      if (thirdChar === "+") {
        const steps = parseInt(fourthChar);
        if (isNaN(steps)) {
          console.error("Invalid step value in move string");
          return null;
        }
        result.endPosition.x = result.startPosition.x; // Same column
        result.endPosition.y = isRed
          ? result.startPosition.y - steps // Forward for red (upward)
          : result.startPosition.y + steps; // Forward for black (downward)
      } else if (thirdChar === "-") {
        const steps = parseInt(fourthChar);
        if (isNaN(steps)) {
          console.error("Invalid step value in move string");
          return null;
        }
        result.endPosition.x = result.startPosition.x; // Same column
        result.endPosition.y = isRed
          ? result.startPosition.y + steps // Backward for red (downward)
          : result.startPosition.y - steps; // Backward for black (upward)
      } else if (thirdChar === "=") {
        const targetColumn = isRed
          ? 9 - parseInt(fourthChar) // Convert perspective for red
          : parseInt(fourthChar); // Target column for black
        result.endPosition.x = targetColumn;
        result.endPosition.y = result.startPosition.y; // Same row
      } else {
        console.error("Invalid direction or target format in move string");
        return null;
      }
  } 
  else if (isHorse(result.piece)) {
    // Determine direction: "+" means advancing, "-" means retreating
    const direction = thirdChar;
    const targetColumn = parseInt(fourthChar);
    if (isNaN(targetColumn)) {
      console.error("Invalid target column for horse move");
      return null;
    }

    // Calculate the target position based on the direction
    if (direction === "+") {
      // Advancing: Horse moves forward (one step vertically, then diagonally)
      result.endPosition.y = isRed
        ? result.startPosition.y - 1 // Forward for red (upward)
        : result.startPosition.y + 1; // Forward for black (downward)
    } else if (direction === "-") {
      // Retreating: Horse moves backward (one step vertically, then diagonally)
      result.endPosition.y = isRed
        ? result.startPosition.y + 1 // Backward for red (downward)
        : result.startPosition.y - 1; // Backward for black (upward)
    } else {
      console.error("Invalid direction for horse move");
      return null;
    }

    // The column the horse lands on
    result.endPosition.x = targetColumn;

    // Validate the "leg" of the horse (must be unobstructed)
    const legPosition = {
      x: result.startPosition.x,
      y: direction === "+" 
          ? (isRed ? result.startPosition.y - 1 : result.startPosition.y + 1) 
          : (isRed ? result.startPosition.y + 1 : result.startPosition.y - 1),
    };

    if (boardGrid[legPosition.y][legPosition.x]) {
      console.error("Invalid horse move: Leg of the horse is obstructed");
      return null;
    }
  }
  else if (isElephant(result.piece)) {
    // Determine direction: "+" means advancing, "-" means retreating
    const direction = thirdChar;
    const targetColumn = parseInt(fourthChar);
    if (isNaN(targetColumn)) {
      console.error("Invalid target column for elephant move");
      return null;
    }

    // Calculate the target position based on the direction
    const columnDelta = Math.abs(result.startPosition.x - targetColumn);
    if (columnDelta !== 2) {
      console.error("Invalid move: Elephant must move exactly two points diagonally");
      return null;
    }

    if (direction === "+") {
      // Advancing: Two rows forward
      result.endPosition.y = isRed
        ? result.startPosition.y - 2 // Forward for red (upward)
        : result.startPosition.y + 2; // Forward for black (downward)
    } else if (direction === "-") {
      // Retreating: Two rows backward
      result.endPosition.y = isRed
        ? result.startPosition.y + 2 // Backward for red (downward)
        : result.startPosition.y - 2; // Backward for black (upward)
    } else {
      console.error("Invalid direction for elephant move");
      return null;
    }

    // The column the elephant lands on
    result.endPosition.x = targetColumn;

    // Validate the "eye" of the elephant (must be unobstructed)
    const eyePosition = {
      x: (result.startPosition.x + result.endPosition.x) / 2,
      y: (result.startPosition.y + result.endPosition.y) / 2,
    };

    if (boardGrid[eyePosition.y][eyePosition.x]) {
      console.error("Invalid elephant move: Eye of the elephant is obstructed");
      return null;
    }

    // Elephants cannot cross the river
    const riverBoundary = isRed ? 4 : 5;
    if ((isRed && result.endPosition.y < riverBoundary) || (!isRed && result.endPosition.y > riverBoundary)) {
      console.error("Invalid move: Elephant cannot cross the river");
      return null;
    }
  }
  else if (isAdvisor(result.piece)) {
    // Determine direction: "+" means advancing, "-" means retreating
    const direction = thirdChar;
    const targetColumn = parseInt(fourthChar);
    if (isNaN(targetColumn)) {
      console.error("Invalid target column for advisor move");
      return null;
    }

    // Calculate the target position based on the direction
    if (direction === "+") {
      // Advancing: One step forward diagonally
      result.endPosition.y = isRed
        ? result.startPosition.y - 1 // Forward for red (upward)
        : result.startPosition.y + 1; // Forward for black (downward)
    } else if (direction === "-") {
      // Retreating: One step backward diagonally
      result.endPosition.y = isRed
        ? result.startPosition.y + 1 // Backward for red (downward)
        : result.startPosition.y - 1; // Backward for black (upward)
    } else {
      console.error("Invalid direction for advisor move");
      return null;
    }

    // The column the advisor lands on
    result.endPosition.x = targetColumn;

    // Advisors cannot leave the palace
    const palaceBoundary = isRed ? 3 : 6;
    if ((isRed && result.endPosition.y < palaceBoundary) || (!isRed && result.endPosition.y > palaceBoundary)) {
      console.error("Invalid move: Advisor cannot leave the palace");
      return null;
    }
  }
  else if (isKing(result.piece)) {
    // Determine direction: "+" means advancing, "-" means retreating, "=" means target column
    const direction = thirdChar;
    const targetColumn = parseInt(fourthChar);
    if (isNaN(targetColumn)) {
      console.error("Invalid target column for king move");
      return null;
    }

    // Calculate the target position based on the direction
    if (direction === "+") {
      // Advancing: One step forward
      result.endPosition.y = isRed
        ? result.startPosition.y - 1 // Forward for red (upward)
        : result.startPosition.y + 1; // Forward for black (downward)
    } else if (direction === "-") {
      // Retreating: One step backward
      result.endPosition.y = isRed
        ? result.startPosition.y + 1 // Backward for red (downward)
        : result.startPosition.y - 1; // Backward for black (upward)
    } else if (direction === "=") {
      // Moving to a target column
      result.endPosition.y = result.startPosition.y; // Same row
    } else {
      console.error("Invalid direction for king move");
      return null;
    }

    // The column the king lands on
    result.endPosition.x = targetColumn;

    // Kings cannot leave the palace
    const palaceBoundary = isRed ? 3 : 6;
    if ((isRed && result.endPosition.y < palaceBoundary) || (!isRed && result.endPosition.y > palaceBoundary)) {
      console.error("Invalid move: King cannot leave the palace");
      return null;
    }
  }
  else if (isPawn(result.piece)) {
    // Determine direction: "+" means advancing, "=" means target moving sideways
    const direction = thirdChar;
    const targetColumn = parseInt(fourthChar);
    if (isNaN(targetColumn)) {
      console.error("Invalid target column for pawn move");
      return null;
    }

    // Calculate the target position based on the direction
    if (direction === "+") {
      // Advancing: One step forward
      result.endPosition.y = isRed
        ? result.startPosition.y - 1 // Forward for red (upward)
        : result.startPosition.y + 1; // Forward for black (downward)
    } else if (direction === "=") {
      // Moving to a target column
      result.endPosition.y = result.startPosition.y; // Same row
    } else {
      console.error("Invalid direction for pawn move");
      return null;
    }

    // The column the pawn lands on
    result.endPosition.x = targetColumn;

    // Pawns cannot move backward
    if ((isRed && result.endPosition.y > result.startPosition.y) || (!isRed && result.endPosition.y < result.startPosition.y)) {
      console.error("Invalid move: Pawn cannot move backward");
      return null;
    }
  }

  // Phase 4:
  // Checking results of phase 3
  if (result.endPosition.x === null || result.endPosition.y === null) {
    console.error("End position was not determined");
    return null;
  }

  // Verify that the end position is within bounds
  if (
    result.endPosition.x < 0 ||
    result.endPosition.x > 8 ||
    result.endPosition.y < 0 ||
    result.endPosition.y > 9
  ) {
    console.error("Move leads to an out-of-bounds position");
    return null;
  }

  // Check if the end position is occupied by an own piece
  const endCell = boardGrid[result.endPosition.y][result.endPosition.x];
  if (endCell && endCell.startsWith(isRed ? "r" : "b")) {
    console.error("Invalid move: End position occupied by own piece");
    return null;
  }

  return result;
}