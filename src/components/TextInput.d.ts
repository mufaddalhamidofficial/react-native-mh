import React from "react"
import { TextInput as RNTextInput, TextInputProps, TextStyle, ViewStyle } from "react-native"

interface CustomTextInputProps extends TextInputProps {
  heading?: string
  error?: string
  setError?: (val: string) => void
  headingStyle: TextStyle
  leftError?: boolean
  renderTextInput?: (props: TextInputProps) => React.ReactElement
  containerStyle?: ViewStyle
  leftXml?: string
  rightXml?: string
  left?: React.ReactElement
  right?: React.ReactElement
  readOnly?: boolean
  parentContainerStyle?: ViewStyle
  shadowVisible?: boolean
  disabled?: boolean
  translate?: (text: string) => string
  isRTL?: boolean
}
declare const TextInput: React.ForwardRefExoticComponent<CustomTextInputProps & React.RefAttributes<RNTextInput>>
export default TextInput
