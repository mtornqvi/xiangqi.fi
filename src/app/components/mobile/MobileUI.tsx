"use client";

import React, { useState } from "react";
import TopNavigation from "./TopNavigation";
import BottomNavigation from "./BottomNavigation";
import { menuItems } from "../../config/mobileMenuConfig";

export const MobileUI = () => {
  const [selectedMenuKey, setSelectedMenuKey] = useState("home");

  const handleNavigationChange = (key: string) => {
    setSelectedMenuKey(key);
  };

  const selectedMenu = menuItems.find((item) => item.key === selectedMenuKey);

  return (
    <>
      <TopNavigation content={selectedMenu?.topNavigationContent} />
      <BottomNavigation onChange={handleNavigationChange} />
    </>
  );
};
