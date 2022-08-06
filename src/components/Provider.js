import { cloneDeep, merge } from "lodash"
import React, { useState } from "react"
import ThemeContext from "../utils/ThemeContext"
import { Provider as RRProvider } from "react-redux"
import { PersistGate } from "redux-persist/integration/react"
import { Provider as PaperProvider } from "react-native-paper"

export default function Provider({ children, defaultTheme, store, persistor, persistorLoading }) {
  const [theme, setTheme] = useState(defaultTheme)
  return (
    <RRProvider store={store}>
      <PersistGate persistor={persistor} loading={persistorLoading}>
        <PaperProvider theme={theme}>
          <ThemeContext.Provider
            value={{ value: theme, update: theme => setTheme(val => cloneDeep(merge(val, theme))) }}
          >
            {children}
          </ThemeContext.Provider>
        </PaperProvider>
      </PersistGate>
    </RRProvider>
  )
}
