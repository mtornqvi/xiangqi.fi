"use client";

import React, { useState } from "react";
import TopNavigation from "../components/mobile/TopNavigation";
import BottomNavigation from "../components/mobile/BottomNavigation";
import { topMenuItems } from "../config/mobileMenuConfig";
import { languageConfig } from "@/config/languageConfig";

interface MobileUIProps {
  locale: (typeof languageConfig.locales)[number];
}

export const MobileUI: React.FC<MobileUIProps> = ({ locale }) => {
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
        locale={locale}
      />
      <BottomNavigation onChange={handleNavigationChange} locale={locale} />
    </>
  );
};
