import { headers } from "next/headers";
import MobileDetect from "mobile-detect";
import { DesktopUI } from "./page.desktop";
import { MobileUI } from "./page.mobile";


// type Params = Promise<{ locale: string }>;

// export default async function Page(props: { params: Params }) {
//   const params = await props.params;

export default async function Page() {


  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "";

  const md = new MobileDetect(userAgent);
  const isMobile = Boolean(md.mobile());

  return (
    <>
      {isMobile ? <MobileUI /> : <DesktopUI />}
    </>
  );
}
