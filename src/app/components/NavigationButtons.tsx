import { Button } from "@mui/material";
import FirstPageIcon from "@mui/icons-material/FirstPage";
import LastPageIcon from "@mui/icons-material/LastPage";
import NavigateBeforeIcon from "@mui/icons-material/NavigateBefore";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";

export const NavigationButtons = () => {
  const icons = [
    { id: 1, component: <FirstPageIcon /> },
    { id: 2, component: <NavigateBeforeIcon /> },
    { id: 3, component: <NavigateNextIcon /> },
    { id: 4, component: <LastPageIcon /> },
  ];

  return (
    <>
      {icons.map((icon) => (
        <Button
          key={icon.id}
          sx={{ backgroundColor: "grey", color: "white", margin: 1 }}
        >
          {icon.component}
        </Button>
      ))}
    </>
  );
};
