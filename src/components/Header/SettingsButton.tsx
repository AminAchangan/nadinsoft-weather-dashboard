import { IconButton } from "@mui/material";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";

interface Props {
  onClick: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

export default function SettingsButton({ onClick }: Props) {
  return (
    <IconButton
      onClick={onClick}
      sx={{
        borderRadius: "8px",
        borderColor: "divider",
        borderStyle: "solid",
        borderWidth: 1,
        height: "40px",
        width: "40px",
        color: "text.secondary",
        "&:hover": {
          borderColor: "primary.main",
          color: "primary.main",
          backgroundColor: "primary.light",
        },
      }}
    >
      <SettingsOutlinedIcon />
    </IconButton>
  );
}
