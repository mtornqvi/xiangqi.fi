"use client";

import React from "react";
import { BottomNavigation, BottomNavigationAction } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import GroupsIcon from "@mui/icons-material/Groups";
import EventIcon from "@mui/icons-material/Event";
import ExtensionIcon from "@mui/icons-material/Extension";
import InfoIcon from "@mui/icons-material/Info";

const BottomNav = ({ onChange }: { onChange: (key: string) => void }) => {
  const keys = ["home", "membership", "events", "game-resources", "about"];
  const [value, setValue] = React.useState(0);

  const handleValueChange = (
    _: React.SyntheticEvent,
    newValue: number,
  ): void => {
    setValue(newValue);
    onChange?.(keys[newValue]);
  };

  return (
    <BottomNavigation
      value={value}
      onChange={handleValueChange}
      showLabels
      sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }}
    >
      <BottomNavigationAction label="Home" icon={<HomeIcon />} />
      <BottomNavigationAction label="Membership" icon={<GroupsIcon />} />
      <BottomNavigationAction label="Events" icon={<EventIcon />} />
      <BottomNavigationAction label="Game Resources" icon={<ExtensionIcon />} />
      <BottomNavigationAction label="About" icon={<InfoIcon />} />
    </BottomNavigation>
  );
};

export default BottomNav;
