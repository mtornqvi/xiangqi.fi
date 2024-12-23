"use client";

import React, { useState } from "react";
import TopNavigation from "../components/mobile/TopNavigation";
import BottomNavigation from "../components/mobile/BottomNavigation";
import { topMenuItems } from "../config/mobileMenuConfig";
import { Lang } from "@/app/config/languageConfig";

interface MobileUIProps {
  lang: Lang;
}

export const MobileUI: React.FC<MobileUIProps> = ({ lang }) => {
  const [selectedMenuKey, setSelectedMenuKey] = useState("home");

  const handleNavigationChange = (key: string) => {
    setSelectedMenuKey(key);
  };

  const selectedMenu = topMenuItems.find(
    (item) => item.key === selectedMenuKey,
  );

  return (
    <>
      <TopNavigation
        content={selectedMenu?.topNavigationContent}
        lang={lang}
      />
      <BottomNavigation onChange={handleNavigationChange} lang={lang} />
    </>
  );
};
