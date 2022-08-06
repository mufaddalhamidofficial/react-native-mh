import React from "react"
import { TouchableOpacity, View } from "react-native"
import { SvgXml } from "react-native-svg"
import { useAppHook } from "../utils/utilFuncs"
import TextFormatted from "./TextFormatted"

export default function Header({ onPress, title, titleColor, backgroundColor, right, left, centerTitle = true }) {
  const { navigation, sbw, theme } = useAppHook()
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingHorizontal: 20,
        paddingVertical: 20,
        backgroundColor: backgroundColor || theme.colors.white,
      }}
    >
      <View style={{ zIndex: 20 }}>
        {!!left ? (
          left
        ) : (
          <TouchableOpacity onPress={onPress || (() => navigation.goBack())}>
            <SvgXml
              xml={`<svg width="24" height="24" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 1792 1792" style="enable-background:new 0 0 1792 1792;" xml:space="preserve"><path d="M259.9,983.3c-23.6-23.2-35.9-55.6-33.6-88.6c-2.4-31.9,10-63,33.6-84.6l546.3-548.3c45.4-45.4,119-45.4,164.4,0s45.4,119,0,164.4L616.3,780.5h833.6c63.8-0.4,115.8,51,116.1,114.8c0,0.2,0,0.4,0,0.7c-0.4,64-52.1,115.8-116.1,116.1H616.3l354.4,353.7c45.4,45.4,45.4,119,0,164.4s-119,45.4-164.4,0l0,0L259.9,983.3z"/></svg>`}
            />
          </TouchableOpacity>
        )}
      </View>
      {sbw(15)}
      <TextFormatted
        style={[
          { fontSize: 16, fontWeight: "700", color: titleColor || "#000" },
          centerTitle ? { position: "absolute", left: 0, right: 0, textAlign: "center" } : {},
        ]}
      >
        {title}
      </TextFormatted>

      <View style={{ flex: 1 }} />
      {!!right && (
        <View style={{ position: "absolute", right: 0, flexDirection: "row", alignItems: "center" }}>{right}</View>
      )}
    </View>
  )
}
