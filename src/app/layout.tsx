import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

import { Roboto } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v15-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../theme";

import { headers } from "next/headers";
import MobileDetect from "mobile-detect";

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

export default async function RootLayout({
  children,
}: PropsWithChildren<object>) {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";

  const md = new MobileDetect(userAgent);
  const isMobile = Boolean(md.mobile());

  if (isMobile) {
    return (
      <html lang="en">
        <body className={roboto.variable}>
          <AppRouterCacheProvider>
            <ThemeProvider theme={theme}>{children}</ThemeProvider>
          </AppRouterCacheProvider>
        </body>
      </html>
    );
  } else {
    return (
      <html lang="en">
        <body className={roboto.variable}>
          <AppRouterCacheProvider>
            <ThemeProvider theme={theme}>{children}</ThemeProvider>
          </AppRouterCacheProvider>
        </body>
      </html>
    );
  }
}
