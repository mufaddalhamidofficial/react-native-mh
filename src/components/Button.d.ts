import React from "react"
import { TextStyle, ColorValue, ViewStyle } from "react-native"

interface ButtonProps {
  text?: String
  render?: (textStyle: TextStyle) => React.ReactNode
  onPress?: () => void
  loading?: Boolean
  color?: ColorValue
  disabled?: Boolean
  containerStyle?: ViewStyle
  textStyle?: TextStyle
  style?: ViewStyle
}

export default function Button(props: ButtonProps): React.ReactNode
