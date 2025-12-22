import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { appTheme } from "./AppTheme";
import type { ComponentType } from "react";

export const StorybookThemeDecorator = (Story: ComponentType) => {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <Story />
    </ThemeProvider>
  );
};

