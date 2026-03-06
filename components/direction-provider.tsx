"use client"

import { DirectionProvider as BaseDirectionProvider } from "@base-ui/react/direction-provider"
import { createContext, useContext, useState, useCallback, useEffect } from "react"

type Direction = "ltr" | "rtl"

interface DirectionContextType {
  direction: Direction
  toggleDirection: () => void
  setDirection: (dir: Direction) => void
}

const DirectionContext = createContext<DirectionContextType | undefined>(undefined)

export function DirectionProvider({ 
  children,
  defaultDirection = "ltr"
}: { 
  children: React.ReactNode
  defaultDirection?: Direction
}) {
  const [direction, setDirectionState] = useState<Direction>(defaultDirection)

  const setDirection = useCallback((dir: Direction) => {
    setDirectionState(dir)
    document.documentElement.dir = dir
    document.documentElement.lang = dir === "rtl" ? "ar" : "en"
  }, [])

  const toggleDirection = useCallback(() => {
    setDirection(direction === "ltr" ? "rtl" : "ltr")
  }, [direction, setDirection])

  useEffect(() => {
    document.documentElement.dir = direction
    document.documentElement.lang = direction === "rtl" ? "ar" : "en"
  }, [direction])

  return (
    <DirectionContext.Provider value={{ direction, toggleDirection, setDirection }}>
      <BaseDirectionProvider direction={direction}>
        {children}
      </BaseDirectionProvider>
    </DirectionContext.Provider>
  )
}

export function useDirectionContext() {
  const context = useContext(DirectionContext)
  if (context === undefined) {
    throw new Error("useDirectionContext must be used within a DirectionProvider")
  }
  return context
}
