import React, { useState } from "react"
import { Platform, StyleSheet, TextInput as RNTextInput, View } from "react-native"
import { Shadow } from "react-native-shadow-2"
import { SvgXml } from "react-native-svg"
import { useAppHook } from "../utils/utilFuncs"
import TextFormatted from "./TextFormatted"

export default function TextInput({
  heading,
  onChangeText,
  error,
  setError,
  style,
  headingStyle,
  readOnly,
  leftError = false,
  renderTextInput,
  containerStyle,
  leftXml,
  rightXml,
  left,
  right,
  textInputStyle,
  render,
  shadowVisible = true,
  ...props
}) {
  const { theme } = useAppHook()
  const [isFocused, setIsFocused] = useState(false)
  const textInputProps = {
    editable: !readOnly,
    caretHidden: false,
    placeholderTextColor: "#00000061",
    borderRadius: 10,
    selectionColor: theme.colors.primary,
    ...props,
    style: [{ paddingVertical: 0, paddingHorizontal: 10, fontFamily: "Sk-Modernist-Regular", color: "#000" }, style],
    onChangeText: txt => {
      onChangeText?.(txt)
      setError?.(null)
    },
    onFocus: () => {
      props?.onFocus?.()
      setIsFocused(true)
    },
    onBlur: () => {
      props?.onBlur?.()
      setIsFocused(false)
    },
  }
  return (
    <View style={[{}, containerStyle]}>
      {!!heading && (
        <TextFormatted style={[{ color: theme.colors.text, fontSize: 15, paddingBottom: 12 }, headingStyle]}>
          {heading}
        </TextFormatted>
      )}
      <Shadow
        viewStyle={{ backgroundColor: "#fff", borderRadius: 5 }}
        radius={shadowVisible ? 5 : 1}
        distance={shadowVisible ? 4 : 0}
        offset={[0, shadowVisible ? 2 : 0]}
        startColor={shadowVisible ? "#0000000D" : "#0000"}
        finalColor={shadowVisible ? "#00000000" : "#0000"}
      >
        {render ? (
          render(textInputProps, isFocused)
        ) : (
          <View
            style={[
              styles.textInput,
              {
                borderWidth: 1,
                borderColor: error ? theme.colors.error : isFocused ? theme.colors.primary : "transparent",
              },
              textInputStyle,
            ]}
          >
            {!!leftXml && <SvgXml xml={leftXml} />}
            {!!left && left}
            <View style={{ flex: 1 }}>
              {renderTextInput ? renderTextInput(textInputProps) : <RNTextInput {...textInputProps} />}
            </View>
            {!!right && right}
            {!!rightXml && <SvgXml xml={rightXml} />}
          </View>
        )}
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
    paddingVertical: 15,
    borderRadius: 5,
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
