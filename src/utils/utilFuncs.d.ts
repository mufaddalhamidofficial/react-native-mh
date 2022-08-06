import { NavigationProp, ParamListBase, RouteProp } from "@react-navigation/native"
import { Moment } from "moment"
import { ScaledSize } from "react-native"
import { Dispatch } from "redux"
import icons from "./icons"
import { DefaultTheme, DefaultTheme as theme } from "./themeBuilder"

export function showToast(msg: String, type?: String, otherProps?: Object): void

interface AppHookReturn extends RouteProp<ParamListBase>, ScaledSize {
  navigation: NavigationProp<ReactNavigation.RootParamList>
  theme: typeof theme
  icons: typeof icons
  sbw: (width: number) => React.ReactNode
  sbh: (height: number) => React.ReactNode
  dispatch: Dispatch<any>
}

export function useAppHook(): AppHookReturn

export function randomDate(start: Moment, end: Moment): Moment

export function sleep(ms: Number): Promise<void>

export function useTheme(): { theme: typeof DefaultTheme; updateTheme: (theme: typeof DefaultTheme) => void }
