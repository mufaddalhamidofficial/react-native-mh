import { ScaledSize } from "react-native"
import { ThemeHookReturn } from "./useTheme"

interface UiHookReturn extends ScaledSize, ThemeHookReturn {
  sbw: (width: number) => React.ReactElement
  sbh: (height: number) => React.ReactElement
}
export default function useUiHook(): UiHookReturn
