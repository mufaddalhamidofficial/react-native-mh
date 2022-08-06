import React, { useContext } from "react"
import { useWindowDimensions, View } from "react-native"
import { useNavigation, useRoute } from "@react-navigation/native"
import moment from "moment"
import Toast from "react-native-toast-message"
import { useDispatch } from "react-redux"
import ThemeContext from "./ThemeContext"

export const showToast = (msg, type = "success", otherProps = {}) => Toast.show({ text1: msg, type, ...otherProps })

export function useAppHook() {
  const navigation = useNavigation()
  const route = useRoute()
  const dimensions = useWindowDimensions()
  const sbw = width => <View style={{ width }} />
  const sbh = height => <View style={{ height }} />
  const dispatch = useDispatch()
  const { value: theme, update: updateTheme } = useContext(ThemeContext)

  return { navigation, ...route, ...dimensions, theme, updateTheme, sbw, sbh, dispatch, showToast }
}

export function useTheme() {
  const { value: theme, update: updateTheme } = useContext(ThemeContext)
  return { theme, updateTheme }
}

export function randomDate(start, end) {
  return moment(start.valueOf() + Math.random() * (end.valueOf() - start.valueOf()))
}

export const sleep = ms => new Promise(r => setTimeout(r, ms))
