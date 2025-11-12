import { useTheme } from "react-admin";
import { themeArgs } from "@/themes/ThemeArgs";

export type IColorSeries = typeof themeArgs.light.presetColorSeries;
export const useColorSeries = (): IColorSeries => {
  const [ themeMode ] = useTheme();
  return themeArgs[themeMode as 'light' | 'dark'].presetColorSeries; 
};