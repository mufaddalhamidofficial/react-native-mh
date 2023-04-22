import React from "react"
import { ColorValue } from "react-native"

interface HeaderProps {
  onPress?: () => void
  title?: String
  backgroundColor?: ColorValue
  centerTitle?: Boolean
  titleColor?: ColorValue
  trailing?: React.ReactElement
  leading?: React.ReactElement
  showBackButton?: Boolean
  height?: Number
  showShadow?: Boolean
}

export default function Header(props: HeaderProps): React.ReactElement
