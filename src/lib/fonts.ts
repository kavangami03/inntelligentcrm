import localFont from "next/font/local";

/**
 * Instrument Sans (SIL Open Font License, see src/assets/fonts): one variable family for the whole
 * site, 600 for headings and 400 to 600 for text and UI. The file is part of the project, so a
 * build never has to reach Google.
 */
export const fontSans = localFont({
  src: "../assets/fonts/instrument-sans-latin.woff2",
  weight: "400 700",
  variable: "--font-sans-src",
  display: "swap",
  adjustFontFallback: "Arial",
});

export const fontVariables = fontSans.variable;
