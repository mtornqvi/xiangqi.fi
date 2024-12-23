"use client";

import React from "react";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useMediaQuery, useTheme } from "@mui/material";

interface MoveListProps {
  moves : string[];
}

export const MoveList = ({
  moves,
} : MoveListProps) => {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));

  const rows = isXs ? 8 : 15;
  const rowHeight = 20;
  const maxHeight = (rows + 4) * rowHeight;

  return (
    <Box
      sx={{
        border: "1px solid lightgray",
        borderRadius: "8px",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <Box
        sx={{
          backgroundColor: "lightblue",
          padding: "8px",
          textAlign: "center",
        }}
      >
        <Typography variant="h6" sx={{ margin: 0 }}>
          MoveList
        </Typography>
      </Box>

      {/* Scrollable Content */}
      <Box
        sx={{
          maxHeight: `${maxHeight}px`,
          overflowY: "auto",
        }}
      >
        {moves?.map((move, index) => (
          <Box
            key={move + index}
            sx={{
              height: `${rowHeight}px`,
              padding: "4px 8px",
              borderBottom: "1px solid lightgray",
            }}
          >
            {index + 1} : {move}
          </Box>
        ))}
      </Box>

      {/* Bottom Row */}
      <Box
        sx={{
          height: `${rowHeight}px`,
          backgroundColor: "lightblue",
        }}
      />
    </Box>
  );
};
