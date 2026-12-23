import { createContext, useContext } from "react"
import { animeData } from "../data/animeData"

const AnimeContext = createContext(null)

export function AnimeProvider({ children }) {
  return (
    <AnimeContext.Provider value={{ animeData }}>
      {children}
    </AnimeContext.Provider>
  )
}

export function useAnime() {
  const context = useContext(AnimeContext)
  if (!context) {
    throw new Error("useAnime must be used within an AnimeProvider")
  }
  return context
}