import { TouchableOpacity } from "react-native"
import React from "react"
import { useAppHook } from "../utils/utilFuncs"
import { SvgXml } from "react-native-svg"

export default function Checkbox({
  selected,
  onPress,
  style,
  activeColor,
  inActiveColor = "#72767D",
  activeColor,
  ...props
}) {
  const { theme } = useAppHook()
  return (
    <TouchableOpacity
      {...props}
      onPress={onPress}
      style={[
        {
          borderWidth: 1.5,
          borderColor: selected ? activeColor || theme.colors.primary : inActiveColor,
          height: 16,
          width: 16,
          borderRadius: 6.5,
          alignItems: "center",
          justifyContent: "center",
        },
        style,
      ]}
    >
      {selected ? (
        <SvgXml
          xml={`<svg width="9" height="7" viewBox="0 0 9 7" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.65356 3.5647L3.59503 5.50535L7.47633 1.62405" stroke="#12496D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
        />
      ) : null}
    </TouchableOpacity>
  )
}
