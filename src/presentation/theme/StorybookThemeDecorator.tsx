import CssBaseline from "@mui/material/CssBaseline";
import { ThemeProvider } from "@mui/material/styles";
import type { ComponentType } from "react";
import { appTheme } from "./AppTheme";

export const StorybookThemeDecorator = (Story: ComponentType) => {
  return (
    <ThemeProvider theme={appTheme}>
      <CssBaseline />
      <Story />
    </ThemeProvider>
  );
};
