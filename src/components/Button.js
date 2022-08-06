import React from "react"
import { ActivityIndicator, StyleSheet, TouchableOpacity, View } from "react-native"
import LinearGradient from "react-native-linear-gradient"
import { Shadow } from "react-native-shadow-2"
import { useTheme } from "../utils/utilFuncs"
import { useAppHook } from "../utils/utilFuncs"
import TextFormatted from "./TextFormatted"

export default function Button({
  text,
  render,
  onPress,
  loading,
  mode,
  color,
  disabled,
  containerStyle = {},
  textStyle = {},
  style = {},
  linear,
  linearProps,
  shadow,
  shadowProps,
}) {
  const {
    theme: { buttonStyles, ...theme },
  } = useTheme()

  linear ??= buttonStyles.linear
  shadow ??= buttonStyles.shadow
  mode ??= buttonStyles.defaultMode

  const textColor =
    mode == "contained"
      ? textStyle?.color ?? buttonStyles.textStyle?.color ?? "#fff"
      : disabled
      ? disabledColor
      : color ?? custContainerStyle.backgroundColor ?? defContainerStyle.backgroundColor ?? primary

  return (
    <TouchableOpacity style={style} disabled={disabled || loading} onPress={loading ? null : onPress}>
      <ButtonContainer
        color={color}
        disabled={disabled}
        mode={mode}
        linear={linear}
        shadow={shadow}
        custContainerStyle={containerStyle}
        custLinearProps={linearProps}
        custShadowProps={shadowProps}
        defContainerStyle={buttonStyles.containerStyle}
        defLinearProps={buttonStyles.linearProps}
        defShadowProps={buttonStyles.shadowProps}
      >
        {loading ? (
          <ActivityIndicator color={textColor} />
        ) : (
          render?.([buttonStyles.textStyle ?? {}, textStyle, { color: textColor }]) || (
            <TextFormatted style={[buttonStyles.textStyle ?? {}, textStyle, { color: textColor }]}>
              {text}
            </TextFormatted>
          )
        )}
      </ButtonContainer>
    </TouchableOpacity>
  )
}

function ButtonContainer({
  children,
  linear = false,
  shadow = false,
  mode,
  defLinearProps = {},
  defShadowProps = {},
  defContainerStyle = {},
  custLinearProps = {},
  custShadowProps = {},
  custContainerStyle = {},
  disabled,
  color,
  ...props
}) {
  const {
    theme: {
      colors: { disabled: disabledColor, primary },
    },
  } = useTheme()

  const containerStyle = [
    { alignItems: "center", justifyContent: "center" },
    defContainerStyle,
    custContainerStyle,
    mode == "outlined"
      ? {
          backgroundColor: "transparent",
          borderWidth: 1,
          borderColor: disabled
            ? disabledColor
            : color ?? custContainerStyle.backgroundColor ?? defContainerStyle.backgroundColor ?? primary,
        }
      : mode == "contained"
      ? {
          backgroundColor: linear
            ? "transparent"
            : disabled
            ? disabledColor
            : color ?? custContainerStyle.backgroundColor ?? defContainerStyle.backgroundColor ?? primary,
        }
      : {
          backgroundColor: "transparent",
        },
  ]
  if (linear && mode == "contained") {
    if (shadow && !disabled) {
      return (
        <Shadow {...defShadowProps} {...custShadowProps}>
          <LinearGradient {...defLinearProps} {...custLinearProps} style={containerStyle}>
            {children}
          </LinearGradient>
        </Shadow>
      )
    }
    return (
      <LinearGradient
        {...defLinearProps}
        {...custLinearProps}
        colors={disabled ? [disabledColor, disabledColor] : custLinearProps.colors ?? defLinearProps.colors}
        style={containerStyle}
      >
        {children}
      </LinearGradient>
    )
  }
  return <View style={containerStyle}>{children}</View>
}
