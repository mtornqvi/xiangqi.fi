"use client";

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Link from "next/link";
import { languageConfig, LocalizedString } from "@/config/languageConfig";

interface TopNavContent {
  title: LocalizedString;
  items: Array<{
    label: LocalizedString;
    description: LocalizedString;
    href: string;
  }>;
}

interface TopNavProps {
  content?: TopNavContent;
  locale: (typeof languageConfig.locales)[number];
}

const TopNav: React.FC<TopNavProps> = ({ content, locale }) => {
  if (!content) return null;

  return (
    <Container maxWidth="sm" sx={{ textAlign: "center", mt: 5 }}>
      <Typography variant="h4" gutterBottom>
        {content.title[locale]}
      </Typography>
      <Box mt={3}>
        <Grid container spacing={2}>
          {content.items.map((item, index) => (
            <Grid item xs={12} key={index}>
              <Link href={item.href} passHref>
                <Button
                  variant="outlined"
                  fullWidth
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    textTransform: "none",
                    justifyContent: "flex-start",
                    padding: 2,
                  }}
                >
                  <Typography variant="h6">{item.label[locale]}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {item.description[locale]}
                  </Typography>
                </Button>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
};

export default TopNav;
