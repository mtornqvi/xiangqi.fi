import React from "react";
import { Box, Typography } from "@mui/material";

export const Notes = () => {
  const rows = 12;
  const rowHeight = 20;
  const maxHeight = rows * rowHeight;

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
          Notes
        </Typography>
      </Box>

      {/* Scrollable Content */}
      <Box
        sx={{
          maxHeight: `${maxHeight}px`,
          overflowY: "auto",
        }}
      ></Box>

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
