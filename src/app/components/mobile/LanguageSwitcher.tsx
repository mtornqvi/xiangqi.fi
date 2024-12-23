"use client";

import React, { useState } from 'react';
import { Menu, MenuItem, IconButton, Tooltip } from '@mui/material';
import Image from 'next/image';
import GlobeIcon from '@mui/icons-material/Public'; // For the globe icon

// Define available languages
const languages = [
  { code: 'fi-FI', label: 'Suomi', flag: '/flags/fi.svg' },
  { code: 'en-US', label: 'English', flag: '/flags/gb.svg' },
  { code: 'zh-CN', label: '中文', flag: '/flags/cn.svg' },
];

// Props for language switcher (if needed)
type LanguageSwitcherProps = {
  currentLanguage: string;
  onLanguageChange: (code: string) => void;
};

const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  currentLanguage,
  onLanguageChange,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  // Handle dropdown open/close
  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  // Handle language change
  const handleLanguageChange = (code: string) => {
    onLanguageChange(code);
    handleClose();
  };

  return (
    <>
      <Tooltip title="Select Language">
        <IconButton onClick={handleOpen}>
          <GlobeIcon />
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        keepMounted
      >
        {languages.map((lang) => (
            <MenuItem 
            key={lang.code} 
            onClick={() => handleLanguageChange(lang.code)}
           selected={lang.code === currentLanguage} // Highlight the current language
          >
              <Image
                src={lang.flag}
                alt={lang.label}
                width={20}
                height={15}
                style={{ marginRight: 10 }}
              />
              {lang.label}
            </MenuItem>
        ))}
      </Menu>
    </>
  );
};

export default LanguageSwitcher;