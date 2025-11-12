import { useTheme } from "react-admin";
import { themeArgs } from "@/themes/ThemeArgs";

export type IThemeArgs = Partial<typeof themeArgs.light>;
export const useThemeArgs = (): IThemeArgs => {
  const [ themeMode ] = useTheme();
  return themeArgs[themeMode as 'light' | 'dark'] as IThemeArgs; 
};