import React from "react"
import { ColorValue } from "react-native"

interface HeaderProps {
  onPress?: () => void
  title?: String
  backgroundColor?: ColorValue
  right?: React.ReactNode
  left?: React.ReactNode
  centerTitle?: Boolean
}

export default function Header(props: HeaderProps): React.ReactNode
