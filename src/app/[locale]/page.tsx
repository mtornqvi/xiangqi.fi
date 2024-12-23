import { headers } from "next/headers";
import MobileDetect from "mobile-detect";
import { DesktopUI } from "./page.desktop";
import { MobileUI } from "./page.mobile";
import { languageConfig } from "@/config/languageConfig";

// In nextJS 15 params are always promises
interface PageProps {
  params: Promise<{
    locale: (typeof languageConfig.locales)[number];
  }>;
}

export default async function Page({ params }: PageProps) {
  const { locale } = await params;

  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";

  const md = new MobileDetect(userAgent);
  const isMobile = Boolean(md.mobile());

  return <>{isMobile ? <MobileUI locale={locale} /> : <DesktopUI />}</>;
}

// This function will generate static params based on your locales
export async function generateStaticParams() {
  const locales = ["fi", "en", "zh"];
  return locales.map((locale) => ({
    locale,
  }));
}
