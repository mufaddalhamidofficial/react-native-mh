import { DefaultTheme as RNPDefaultTheme } from "react-native-paper"

const defaultPrimaryColor = "#00f"

export const DefaultTheme = {
  ...RNPDefaultTheme,
  // colors: {},
  // dark: false,
  // fonts: {
  //   fontFamily: "",
  // },
  buttonStyles: {
    textStyle: { color: "#fff", fontSize: 15, fontWeight: "700" },
    defaultMode: "outlined",
    containerStyle: {
      backgroundColor: defaultPrimaryColor,
      borderRadius: 5,
      paddingHorizontal: 20,
      paddingVertical: 18,
    },
    linear: false,
    linearProps: {
      colors: [defaultPrimaryColor, defaultPrimaryColor],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
      useAngle: false,
      angle: 0.5,
      angleCenter: { x: 5, y: 5 },
    },
    shadow: false,
    shadowProps: {
      startColor: "#000",
      finalColor: "#000",
      distance: 10,
      radius: 0,
      offset: { x: 0, y: 0 },
      paintInside: true,
      sides: ["left", "right", "top", "bottom"],
      corners: ["left", "right", "top", "bottom"],
      style: {},
    },
  },
}

export const createTheme = data => {
  return DefaultTheme
}

/**
 * Theme will have following data -
 * color
 * fonts
 * textinput styles
 * button styles
 * header styles
 */
