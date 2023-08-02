import React from "react"
import { ColorValue, TouchableOpacityProps } from "react-native"
import { DefaultTheme } from "../utils/themeBuilder"

interface ProviderProps {
  children: React.ReactElement
  defaultTheme?: typeof DefaultTheme
  theme?: typeof DefaultTheme
  store: any
  persistor: any
  persistorLoading?: React.ReactElement | null
  storeTheme?: Boolean
}

export default function Provider(props: ProviderProps): React.ReactElement
