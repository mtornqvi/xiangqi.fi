"use client";

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Link from "next/link";
import { Lang, LocalizedString } from "@/app/config/languageConfig";
import i18n from "@/app/config/i18n";

import LanguageSwitcher from "@/app/components/mobile/LanguageSwitcher";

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
  lang: Lang;
}

const TopNav: React.FC<TopNavProps> = ({ content, lang }) => {

  // Function to handle language change
  const handleLanguageChange = (language: string) => {
    i18n.changeLanguage(language); // Changes the language using next-i18next
  };

  if (!content) return null;

  return (
    <Container maxWidth="sm" sx={{ textAlign: "center", mt: 5 }}>
      <Grid container spacing={2}>
        <Grid item xs={10}>
          <Typography variant="h4" gutterBottom>
            {content.title[lang]}
          </Typography>
        </Grid>
        <Grid item xs={2}> 
          <LanguageSwitcher
            currentLanguage={i18n.language} // Pass the current language
            onLanguageChange={handleLanguageChange} // Handle language change
          />
        </Grid>
      </Grid>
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
                  <Typography variant="h6">{item.label[lang]}</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {item.description[lang]}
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
