import moment from "moment"
import Toast from "react-native-toast-message"

export { default as randomColor } from "./randomColor"

export const showToast = (msg, type = "success", otherProps = {}) => Toast.show({ text1: msg, type, ...otherProps })

export function randomDate(start, end) {
  return moment(start.valueOf() + Math.random() * (end.valueOf() - start.valueOf()))
}

export const sleep = ms => new Promise(r => setTimeout(r, ms))
