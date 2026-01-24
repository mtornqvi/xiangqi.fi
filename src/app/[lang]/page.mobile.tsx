"use client";

import React, { useEffect, useState } from "react";
import TopNavigation from "@/app/components/mobile/TopNavigation";
import BottomNavigation from "@/app/components/mobile/BottomNavigation";
import { topMenuItems, topMenuKeys } from "@/app/config/mobileMenuConfig";
import { Lang } from "@/app/config/languageConfig";

interface MobileUIProps {
  lang: Lang;
}

export const MobileUI: React.FC<MobileUIProps> = ({ lang }) => {
  // Load menukey from local storage
  const [storedMenuKey, setStoredMenuKey] = useState<string>("");

  useEffect(() => {
    // Check if we are running in the browser
    if (typeof window !== "undefined") {
      const menuKey = localStorage.getItem("menukey") ?? "";
      setStoredMenuKey(menuKey);
    }
  }, []);  

  // Check if stored menu key is valid
  const isValidMenuKey = topMenuKeys.includes(storedMenuKey);

  const [selectedMenuKey, setSelectedMenuKey] = useState(
    isValidMenuKey ? storedMenuKey : topMenuKeys[0],
  );
  const initialMenuKeyIndex = topMenuKeys.indexOf(selectedMenuKey);

  const handleNavigationChange = (key: string) => {
    setSelectedMenuKey(key);
  };

  const selectedMenu = topMenuItems.find(
    (item) => item.key === selectedMenuKey,
  );

  return (
    <>
      <TopNavigation content={selectedMenu?.topNavigationContent} lang={lang} />
      <BottomNavigation
        onChange={handleNavigationChange}
        lang={lang}
        initialMenuKeyIndex={initialMenuKeyIndex}
      />
    </>
  );
};
