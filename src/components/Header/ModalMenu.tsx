import { Button, ButtonGroup, Menu, Typography } from "@mui/material";
import { Box } from "@mui/system";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import { useTranslation } from "react-i18next";

type ModalMenuProps = {
  anchorEl: HTMLElement | null;
  open: boolean;
  handleClose: () => void;
  setMode: (mode: "light" | "dark") => void;
  isLight: boolean;
  handleSetLang: (lng: "en" | "fa") => void;
  currentLang: string;
  handleExit: () => void;
};

function ModalMenu({
  anchorEl,
  open,
  handleClose,
  setMode,
  isLight,
  handleSetLang,
  currentLang,
  handleExit,
}: ModalMenuProps) {
  const { t } = useTranslation();
  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={handleClose}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      PaperProps={{
        elevation: 6,
        sx: {
          borderRadius: "8px",
          width: 220,
          height: 240,
          px: "16px",
          boxShadow:
            "0px 5px 5px -3px #00000033, 0px 8px 10px 1px #00000024, 0px 3px 14px 2px #0000001F",
        },
      }}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <Box sx={{ borderBottom: "1px solid lightGray", pb: "16px" }}>
          <Typography
            variant="subtitle2"
            fontSize="16px"
            fontWeight={400}
            mb={1}
          >
            {t("mode")}
          </Typography>
          <ButtonGroup
            variant="outlined"
            fullWidth
            sx={{
              width: "187px",
              height: "33px",
              borderRadius: "4px",
              "& .MuiButton-root": { textTransform: "none" },
              flexDirection: currentLang === "fa" ? "row-reverse" : "row",
            }}
          >
            <Button
              startIcon={<LightModeOutlinedIcon />}
              onClick={() => setMode("light")}
              variant="outlined"
              sx={{
                borderColor: isLight ? "#2196F3" : "#8895A0",
                color: isLight ? "#2196F3" : "#8895A0",
                borderRadius: "4px",
                gap: "8px",
                "&:hover": {
                  borderColor: "#2196F3",
                  color: "#2196F3",
                },
              }}
            >
              {t("light")}
            </Button>
            <Button
              startIcon={<DarkModeOutlinedIcon />}
              onClick={() => setMode("dark")}
              variant="outlined"
              sx={{
                borderColor: !isLight ? "#2196F3" : "#8895A0",
                color: !isLight ? "#2196F3" : "#8895A0",
                borderRadius: "4px",
                gap: "8px",
                "&:hover": {
                  borderColor: "#2196F3",
                  color: "#2196F3",
                },
              }}
            >
              {t("dark")}
            </Button>
          </ButtonGroup>
        </Box>

        <Box sx={{ borderBottom: "1px solid lightGray", pb: "16px" }}>
          <Typography
            variant="subtitle2"
            fontSize="16px"
            fontWeight={400}
            mb={1}
          >
            {t("language")}
          </Typography>
          <ButtonGroup
            variant="outlined"
            fullWidth
            sx={{
              width: "187px",
              height: "33px",
              borderRadius: "4px",
              "& .MuiButton-root": { textTransform: "none" },
              flexDirection: currentLang === "fa" ? "row-reverse" : "row",
            }}
          >
            <Button
              onClick={() => handleSetLang("en")}
              variant="outlined"
              sx={{
                borderColor: currentLang === "en" ? "#2196F3" : "#8895A0",
                color: currentLang === "en" ? "#2196F3" : "#8895A0",
                borderRadius: "4px",
                "&:hover": {
                  borderColor: "#2196F3",
                  color: "#2196F3",
                },
              }}
            >
              {t("en")}
            </Button>
            <Button
              onClick={() => handleSetLang("fa")}
              variant="outlined"
              sx={{
                borderColor: currentLang === "fa" ? "#2196F3" : "#8895A0",
                color: currentLang === "fa" ? "#2196F3" : "#8895A0",
                borderRadius: "4px",
                "&:hover": {
                  borderColor: "#2196F3",
                  color: "#2196F3",
                },
              }}
            >
              {t("fa")}
            </Button>
          </ButtonGroup>
        </Box>

        <Button
          variant="text"
          startIcon={<ExitToAppIcon />}
          onClick={handleExit}
          sx={{
            fontSize: "16px",
            textTransform: "none",
            mt: 0.5,
            justifyContent: "flex-start",
            color: "text.secondary",
            gap: "8px",
          }}
        >
          {t("exit")}
        </Button>
      </Box>
    </Menu>
  );
}

export default ModalMenu;
