// Default fen:
// 'rneakaenr/9/1c5c1/p1p1p1p1p/9/9/P1P1P1P1P/1C5C1/9/RNEAKAENR w - - - 0'
// after the pieces, it also contains the active color & fullmove number

import { lookUpPiece } from "./lookUpPiece";

export const parseFen = (fen: string) => {
  const ranks = fen.split("/");
  const fileLength = 9; // vertical lines of the board
  const rankLength = 10; // horizontal lines of the board
  const boardGrid: (string | null)[][] = Array.from(
    { length: rankLength },
    () => Array(fileLength).fill(null),
  );

  ranks.forEach((rank, rankIndex) => {
    let fileIndex = 0;

    for (const char of rank) {
      // Stop if the end of the board is reached
      if (fileIndex >= fileLength) {
        break;
      } else if (!isNaN(Number(char))) {
        // Handle empty squares represented by numbers (e.g., "3" means 3 empty squares)
        fileIndex += Number(char);
      } else {
        // Place a piece at the corresponding position
        boardGrid[rankIndex][fileIndex] = lookUpPiece(char);
        fileIndex++;
      }
    }
  });

  return boardGrid;
};
