// theme/index.ts
import { ms } from "@/src/utils/scaling-utils";
import { StyleSheet } from "react-native-unistyles";

/**
 * Spacing Scale (similar to Tailwind / shadcn)
 */
const spacing = {
  xs: ms(2),
  sm: ms(4),
  md: ms(8),
  lg: ms(16),
  xl: ms(24),
  // custom pass value if needed

};

/**
 * Font Size Scale
 */
const fontSize = {
  xs: ms(10),
  sm: ms(12),
  md: ms(14),
  lg: ms(18),
  xl: ms(20),
  "2xl": ms(24),
  "3xl": ms(30),
  "4xl": ms(36),
  "5xl": ms(48),
};

/**
 * Full grayscale palette (shadcn-style)
 */
const gray = {
  50: "#fafafa",
  100: "#f4f4f5",
  200: "#e4e4e7",
  300: "#d4d4d8",
  400: "#a1a1aa",
  500: "#71717a",
  600: "#52525b",
  700: "#3f3f46",
  800: "#27272a",
  900: "#18181b",
  950: "#0f0f0f",
};

const white = "#ffffff";
const black = "#000000";

/**
 * Radius scale
 */
const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 20,
  full: 9999, // for pill buttons, avatars
};

/**
 * Opacity scale
 */
const opacity = {
  disabled: 0.4,
  muted: 0.7,
  overlay: 0.6,
};

/**
 * Themes: Light + Dark with semantic tokens
 */
const lightTheme = {
  colors: {
    // brand colors
    primary: "#6366f1",
    secondary: "#000000",
    // palette
    white,
    black,
    gray,
    // semantic
    background: white,
    foreground: gray[900],
    card: white,
    muted: gray[100],
    border: gray[200],
    input: gray[100],
    accent: "#6366f1", // indigo-500
    destructive: "#ef4444",
    success: "#22c55e",
    warning: "#eab308",
    info: "#3b82f6",
    shadow: black,
  },
  spacing,
  fontSize,
  radius,
  opacity,
};

const darkTheme = {
  colors: {
    // brand colors
    primary: "#6366f1",
    secondary: "#ffffff",
    // palette
    white,
    black,
    gray,
    // semantic
    background: gray[950],
    foreground: gray[50],
    card: gray[900],
    muted: gray[800],
    border: gray[700],
    input: gray[800],
    accent: "#818cf8", // indigo-400
    destructive: "#ef4444",
    success: "#22c55e",
    warning: "#eab308",
    info: "#3b82f6",
    shadow: black,
  },
  spacing,
  fontSize,
  radius,
  opacity,
};

/**
 * App themes
 */
const appThemes = {
  light: lightTheme,
  dark: darkTheme,
};

/**
 * Breakpoints
 */
const breakpoints = {
  xs: 0,
  sm: 300,
  md: 500,
  lg: 800,
  xl: 1200,
} as const;

/**
 * Unistyles types
 */
type AppBreakpoints = typeof breakpoints;
type AppThemes = typeof appThemes;

declare module "react-native-unistyles" {
  export interface UnistylesThemes extends AppThemes {}
  export interface UnistylesBreakpoints extends AppBreakpoints {}
}

/**
 * Configure unistyles
 */
StyleSheet.configure({
  settings: {
    adaptiveThemes: true,
  },
  breakpoints,
  themes: appThemes,
});
