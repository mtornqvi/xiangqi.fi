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
import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { findMenuKeyIndexCorrespondingToLocation } from "@/app/config/mobileMenuConfig";

interface MobileUIProps {
  lang: Lang;
}

export const MobileUI: React.FC<MobileUIProps> = ({ lang }) => {
  const router = useRouter();
  const pathname = usePathname();

  const moves = ["C2=5", "C8=4"];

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
            <DisplayBoard />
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
