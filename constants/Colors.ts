/**
 * Professional dark purple color scheme
 */

const tintColorLight = "#6A0DAD"; // professional purple
const tintColorDark = "#9B59B6"; // softer purple accent for dark mode

export const Colors = {
  light: {
    text: "#11181C",
    background: "#FFFFFF",
    tint: tintColorLight,
    icon: "#5C5C5C",
    tabIconDefault: "#5C5C5C",
    tabIconSelected: tintColorLight,
  },
  dark: {
    text: "#ECEDEE",
    background: "#121212", // professional dark background (not purple)
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
  },
};
