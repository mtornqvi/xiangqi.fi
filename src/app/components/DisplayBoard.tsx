import React from "react";
import Image from "next/image";
import { pieceImages } from "@/app/assets/pieceImages";
import { defaultFen } from "@/app/assets/defaultFen";
import { parseFen } from "@/app/utils/parseFen";
import { isValidXiangqiFEN } from "@/app/utils/validateFen";

interface DisplayBoardProps {
  inputFen?: string;
}

export const DisplayBoard = ({ inputFen }: DisplayBoardProps) => {

  let fen = defaultFen;

  // To avoid thrown errors, using try-catch
  try {
    // Check if inputFen is a valid Xiangqi FEN
    if (inputFen && isValidXiangqiFEN(inputFen)) {
      fen = inputFen;
    }
  } catch (error) {
    console.error(error);
    
  }
  
  const boardGrid = parseFen(fen);

  // Constants for base sizes (original dimensions)
  const baseGridSize = 54; // Size of each square in pixels
  const baseBoardWidth = 576; // Original board width in pixels
  const baseBoardHeight = 626; // Original board height in pixels
  const boardRatio = baseBoardWidth / baseBoardHeight;

  // adjusted width versus original width
  const baseOffsetX = 100; // Original X offset
  const baseOffsetY = 95; // Original Y offset

  const numbers = [...Array(9)].map((_, index) => index + 1); //1-9
  const chineseNumbers = ["九", "八", "七", "六", "五", "四", "三", "二", "一"];
  const fontSize = "0.8em";

  return (
    <div
      style={{
        position: "relative",
        width: "100%", // Full width of the parent container
        maxWidth: "576px", // Limit scaling to original size
        aspectRatio: boardRatio, // Preserve aspect ratio
      }}
    >
      {/* Display the board image */}
      <Image
        src="/board.png"
        alt="board"
        width={baseBoardWidth}
        height={baseBoardHeight}
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />

      {/* Add numbers above the first row */}
      <div
        style={{
          position: "absolute",
          top: `${((baseOffsetY - 1.3 * baseGridSize) / baseBoardHeight) * 100}%`,
          left: `${((baseOffsetX - baseGridSize) / baseBoardWidth) * 100}%`,
          width: `${((9 * baseGridSize) / baseBoardWidth) * 100}%`,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {numbers.map((_, index) => (
          <div
            key={`top-${index}`}
            style={{
              width: `${(baseGridSize / baseBoardWidth) * 100}%`,
              textAlign: "center",
              fontSize: fontSize,
              fontWeight: "bold",
            }}
          >
            {index + 1}
          </div>
        ))}
      </div>

      {/* Map over the grid and display pieces */}
      {boardGrid.map((row, rowIndex) =>
        row.map((piece, colIndex) => {
          if (!piece) return null; // Skip empty squares

          // Calculate the position for each piece
          const scaledOffsetX = (baseOffsetX / baseBoardWidth) * 100;
          const scaledOffsetY = (baseOffsetY / baseBoardHeight) * 100;
          const pieceX =
            scaledOffsetX +
            ((colIndex * baseGridSize - baseGridSize / 2) / baseBoardWidth) *
              100;
          const pieceY =
            scaledOffsetY +
            ((rowIndex * baseGridSize - baseGridSize / 2) / baseBoardHeight) *
              100;
          // Dynamically calculate scaled piece size in percentage
          const scaledGridSizePercentageX =
            (baseGridSize / baseBoardWidth) * 100;
          const scaledGridSizePercentageY =
            (baseGridSize / baseBoardHeight) * 100;

          return (
            <Image
              key={`${rowIndex}-${colIndex}`}
              src={pieceImages[piece]}
              alt={piece}
              width={baseGridSize}
              height={baseGridSize}
              style={{
                position: "absolute",
                left: `${pieceX}%`,
                top: `${pieceY}%`,
                transform: "translate(-50%, -50%)", // Center the image on the intersection
                width: `${scaledGridSizePercentageX}%`,
                height: `${scaledGridSizePercentageY}%`,
              }}
            />
          );
        }),
      )}

      {/* Add Chinese numbers below the last row */}
      <div
        style={{
          position: "absolute",
          top: `${((baseOffsetY + 9 * baseGridSize) / baseBoardHeight) * 100}%`,
          left: `${((baseOffsetX - baseGridSize) / baseBoardWidth) * 100}%`,
          width: `${((9 * baseGridSize) / baseBoardWidth) * 100}%`,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        {chineseNumbers.map((num, index) => (
          <div
            key={`bottom-${index}`}
            style={{
              width: `${(baseGridSize / baseBoardWidth) * 100}%`,
              textAlign: "center",
              fontSize: fontSize,
              fontWeight: "bold",
            }}
          >
            {num}
          </div>
        ))}
      </div>
    </div>
  );
};
