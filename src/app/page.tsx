import { headers } from "next/headers";
import MobileDetect from "mobile-detect";
import { DesktopUI } from "./desktop";
import { MobileUI } from "./components/mobile/MobileUI";

export default async function Page() {
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";

  const md = new MobileDetect(userAgent);
  const isMobile = Boolean(md.mobile());

  return isMobile ? <MobileUI /> : <DesktopUI />;
}
