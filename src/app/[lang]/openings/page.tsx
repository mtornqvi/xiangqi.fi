import { headers } from "next/headers";
import MobileDetect from "mobile-detect";
import { MobileUI } from "./page.mobile";
import { DesktopUI } from "./page.desktop";
import { Lang } from "@/app/config/languageConfig";

// In nextJS 15 params are always promises
interface PageProps {
  params: Promise<{
    lang: Lang;
  }>;
}

export default async function Page({ params }: PageProps) {
  // Note : It seems on docker, lang (e.g. fi) is handled correctly with route, not locale (e.g. fi-FI)
  const { lang } = await params;

  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";

  const md = new MobileDetect(userAgent);
  const isMobile = Boolean(md.mobile());

  return (
    <>
      {isMobile ? <MobileUI lang={lang} /> : <DesktopUI />}
    </>
  )
}
