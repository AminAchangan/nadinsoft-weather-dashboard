import type { AppColorMode } from "../../theme/theme";

export interface HeaderProps {
  city: string;
  onCityChange: (city: string) => void;
}

export interface ModalMenuProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  handleClose: () => void;
  setMode: (mode: AppColorMode) => void;
  isLight: boolean;
  handleSetLang: (lng: "en" | "fa") => Promise<void>;
  currentLang: string;
  handleExit: () => void;
}
