// Note : This file is used to wrap the entire application with the ThemeProvider and AppRouterCacheProvider.
// Integrating MUI with Next.js requires a ThemeProvider to be wrapped around the entire application.
import type { Metadata } from "next";

import type { PropsWithChildren } from "react";

import { Roboto } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../theme";

export const metadata: Metadata = {
  title: "Xiangqi-avaukset",
  description: "Xiangqi-avaukset",
};

const roboto = Roboto({
  weight: ["300", "400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-roboto",
});

export default function RootLayout(props: PropsWithChildren<object>) {
  return (
    <html lang="en">
      <body className={roboto.variable}>
        <AppRouterCacheProvider>
          <ThemeProvider theme={theme}>{props.children}</ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
