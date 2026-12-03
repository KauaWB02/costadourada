import {
  createContext,
  createElement,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"

type StoryProgressValue = {
  progress: number
  chapter: number
}

const StoryProgressContext = createContext<StoryProgressValue>({
  progress: 0,
  chapter: 0,
})

export function StoryProgressProvider({
  progress,
  children,
}: {
  progress: number
  children: ReactNode
}) {
  const chapter = useMemo(() => {
    if (progress < 0.18) return 0
    if (progress < 0.36) return 1
    if (progress < 0.54) return 2
    if (progress < 0.72) return 3
    if (progress < 0.88) return 4
    return 5
  }, [progress])

  const value = useMemo(() => ({ progress, chapter }), [progress, chapter])

  return createElement(StoryProgressContext.Provider, { value }, children)
}

export function useStoryProgress() {
  return useContext(StoryProgressContext)
}

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  return reduced
}
