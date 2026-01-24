"use client";

import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import { DisplayBoard } from "@/app/components/DisplayBoard";
import { NavigationButtons } from "@/app/components/NavigationButtons";
import { MoveList } from "@/app/components/MoveList";
import { Notes } from "@/app/components/Notes";
import BottomNavigation from "@/app/components/mobile/BottomNavigation";
import { Lang } from "@/app/config/languageConfig";
import { useCallback, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { findMenuKeyIndexCorrespondingToLocation } from "@/app/config/mobileMenuConfig";
import { defaultFen } from "@/app/assets/defaultFen";
import { calculateFen } from "@/app/utils/calculateFen";

interface MobileUIProps {
  lang: Lang;
}

export const MobileUI: React.FC<MobileUIProps> = ({ lang }) => {
  const router = useRouter();
  const pathname = usePathname();


  // Temporary data for the move list, later to be replaced with data from the database
  const [moves, setMoves] = useState(["C2=5", "H8+7"]);


  // Temporary calculation
  // Start with the defaultFen, and calculate the fens for each move in the game
  // Using helper function calculateFen

  let initialFensByMove: string[] = [];
  try {
    const fensArray: string[] = [defaultFen];
    initialFensByMove = moves.reduce<string[]>((fens, move, index) => {
      const previousFen = index === 0 ? defaultFen : fens[index - 1];
      const newFen = calculateFen(previousFen, move);
      if (newFen !== null) {
        return [...fens, newFen];
      }
      return fens;
    }, fensArray);
  } catch (error) {
    console.error("Error calculating FENs\n", error);
  }

  // Temporary data for the fens, later to be replaced with data from the database
  // Contains fens for each move in the game
  const [fensByMove, setFensByMove] = useState(initialFensByMove);

  const [currentMoveIndex, setCurrentMoveIndex] = useState(0);

  // If user selects a menu item on the bottom navigation, display the corresponding page and store the menu key in the local storage
  const handleChange = useCallback(
    (menukey: string) => {
      localStorage.setItem("menukey", menukey);
      router.push(`/${lang}/`);
    },
    [lang, router],
  );

  const initialMenuKeyIndex =
    findMenuKeyIndexCorrespondingToLocation(pathname) ?? 0;

  return (
    <Container>
      <Typography
        variant="h4"
        gutterBottom
        sx={{
          textAlign: {
            xs: "center", // Center text on extra small screens
            sm: "left", // Align text to the left on small and larger screens
          },
        }}
      >
        Xiangqi Openings
      </Typography>
      <Paper elevation={3}>
        <Grid container justifyContent="center">
          <Grid item xs={12} md={4}>
            <DisplayBoard inputFen={fensByMove[currentMoveIndex]} />
            <NavigationButtons />
          </Grid>
          <Grid item xs={6} md={4}>
            <MoveList moves={moves} />
          </Grid>
          <Grid item xs={6} md={4}>
            <Notes />
          </Grid>
        </Grid>
      </Paper>
      <BottomNavigation
        onChange={handleChange}
        lang={lang}
        initialMenuKeyIndex={initialMenuKeyIndex}
      />
    </Container>
  );
};
