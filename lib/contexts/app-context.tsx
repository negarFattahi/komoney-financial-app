"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

type Language = "fa" | "en"

interface User {
  name: string
}

interface AppContextType {
  language: Language
  toggleLanguage: () => void
  theme: "light" | "dark"
  toggleTheme: () => void
  user: User | null
  login: (name: string) => void
  logout: () => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("fa")
  const [theme, setTheme] = useState<"light" | "dark">("light")
  const [user, setUser] = useState<User | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Load saved preferences from localStorage
    const savedLanguage = localStorage.getItem("komoney-language") as Language
    const savedTheme = localStorage.getItem("komoney-theme") as "light" | "dark"
    const savedUser = localStorage.getItem("komoney-user")

    if (savedLanguage) setLanguage(savedLanguage)
    if (savedTheme) {
      setTheme(savedTheme)
      if (savedTheme === "dark") {
        document.documentElement.classList.add("dark")
      }
    }
    if (savedUser) setUser(JSON.parse(savedUser))
  }, [])

  const toggleLanguage = () => {
    const newLanguage = language === "fa" ? "en" : "fa"
    setLanguage(newLanguage)
    localStorage.setItem("komoney-language", newLanguage)
    document.documentElement.dir = newLanguage === "fa" ? "rtl" : "ltr"
    document.documentElement.lang = newLanguage
  }

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light"
    setTheme(newTheme)
    localStorage.setItem("komoney-theme", newTheme)
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }

  const login = (name: string) => {
    const newUser = { name }
    setUser(newUser)
    localStorage.setItem("komoney-user", JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("komoney-user")
  }

  useEffect(() => {
    if (mounted) {
      document.documentElement.dir = language === "fa" ? "rtl" : "ltr"
      document.documentElement.lang = language
    }
  }, [language, mounted])

  if (!mounted) {
    return null
  }

  return (
    <AppContext.Provider
      value={{
        language,
        toggleLanguage,
        theme,
        toggleTheme,
        user,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (context === undefined) {
    throw new Error("useApp must be used within AppProvider")
  }
  return context
}
