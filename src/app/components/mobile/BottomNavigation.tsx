"use client";

import React from "react";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import HomeIcon from "@mui/icons-material/Home";
import GroupsIcon from "@mui/icons-material/Groups";
import EventIcon from "@mui/icons-material/Event";
import ExtensionIcon from "@mui/icons-material/Extension";
import InfoIcon from "@mui/icons-material/Info";
import { Lang, LocalizedString } from "@/app/config/languageConfig";
import { bottomMenuItems } from "@/app/config/mobileMenuConfig";

// Ensure bottomMenuItems label is properly typed
interface MenuItem {
  key: string;
  label: LocalizedString;
}

// Define the icon mapping
const iconMap: Record<string, React.ReactNode> = {
  home: <HomeIcon />,
  membership: <GroupsIcon />,
  events: <EventIcon />,
  "game-resources": <ExtensionIcon />,
  about: <InfoIcon />,
};

interface BottomNavProps {
  onChange: (key: string) => void;
  lang: Lang;
  initialMenuKeyIndex: number;
}

const BottomNav: React.FC<BottomNavProps> = ({
  onChange,
  lang,
  initialMenuKeyIndex,
}) => {
  const [value, setValue] = React.useState(initialMenuKeyIndex);

  const handleValueChange = (
    _: React.SyntheticEvent,
    newValue: number,
  ): void => {
    setValue(newValue);
    onChange?.(bottomMenuItems[newValue].key);
  };

  return (
    <BottomNavigation
      value={value}
      onChange={handleValueChange}
      showLabels
      sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }}
    >
      {bottomMenuItems.map((item: MenuItem) => (
        <BottomNavigationAction
          key={item.key}
          label={item.label[lang]}
          icon={iconMap[item.key]} // Map the key to the corresponding icon
        />
      ))}
    </BottomNavigation>
  );
};

export default BottomNav;
