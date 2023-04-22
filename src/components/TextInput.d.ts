import { TextInputProps, TextStyle, ViewStyle } from "react-native"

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
}

export default function TextInput(props: CustomTextInputProps): React.ReactElement
