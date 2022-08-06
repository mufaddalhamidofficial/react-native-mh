import React, { useState } from "react"
import { Platform, StyleSheet, TextInput as RNTextInput, View } from "react-native"
import { Shadow } from "react-native-shadow-2"
import { SvgXml } from "react-native-svg"
import { useAppHook } from "../utils/utilFuncs"
import PickerSelect from "./PickerSelect"
import TextFormatted from "./TextFormatted"

export default function PickerInput({
  heading,
  error,
  setError,
  headingStyle,
  readOnly,
  leftError = false,
  containerStyle,
  leftXml,
  left,
  ...props
}) {
  const { theme } = useAppHook()
  const [isFocused, setIsFocused] = useState(false)

  return (
    <View style={[{}, containerStyle]}>
      {!!heading && (
        <TextFormatted style={[{ color: theme.colors.text, fontSize: 15, paddingBottom: 12 }, headingStyle]}>
          {heading}
        </TextFormatted>
      )}
      <Shadow
        viewStyle={{ backgroundColor: "#fff", borderRadius: 5 }}
        radius={5}
        distance={4}
        offset={[0, 2]}
        startColor="#0000000D"
        finalColor="#00000000"
      >
        <View
          style={[
            styles.textInput,
            {
              borderWidth: 1,
              borderColor: error ? theme.colors.error : isFocused ? theme.colors.primary : "transparent",
            },
          ]}
        >
          {!!leftXml && <SvgXml xml={leftXml} />}
          {!!left && left}
          <View style={{ flex: 1 }}>
            <PickerSelect {...props} />
          </View>
        </View>
      </Shadow>
      {!!error && typeof error === "string" && (
        <TextFormatted style={[styles.error, { marginHorizontal: leftError ? 0 : 10, color: theme.colors.error }]}>
          {error}
        </TextFormatted>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  textInput: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    color: "#000",
    fontSize: 13,
    borderRadius: 5,
    fontFamily: "DMSans-Regular",
    height: Platform.OS == "ios" ? 50 : null,
    alignItems: "center",
    backgroundColor: "#fff",
    flexDirection: "row",
    width: "100%",
  },
  error: {
    marginTop: 2,
    fontSize: 12,
    fontWeight: "700",
  },
})
