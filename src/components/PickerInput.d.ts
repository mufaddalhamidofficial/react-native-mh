import React from "react"
import { CustomPickerSelectProps } from "./PickerSelect"

interface CustomPickerInputProps extends CustomPickerSelectProps {
  heading?: string
  error?: string
  setError?: (val: string) => void
  headingStyle: TextStyle
  leftError?: boolean
  containerStyle?: ViewStyle
  leftXml?: string
  left?: React.ReactNode
  readOnly?: boolean
}

export default function PickerInput(props: CustomPickerInputProps): React.ReactNode
