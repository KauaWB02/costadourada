import { lazy, Suspense, useEffect, useRef, useState } from "react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { Cookies } from "./components/Cookies"
import { Header } from "./components/Header"
import { ProgressRail } from "./components/ProgressRail"
import { Story } from "./components/Story"
import { WA, IG } from "./data/content"
import { StoryProgressProvider, useReducedMotion } from "./hooks/useStoryProgress"

const SceneCanvas = lazy(() =>
  import("./scene/SceneCanvas").then((module) => ({ default: module.SceneCanvas }))
)

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const scroller = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const reduced = useReducedMotion()

  useEffect(() => {
    const root = scroller.current
    if (!root) return

    const trigger = ScrollTrigger.create({
      trigger: root,
      start: "top top",
      end: "bottom bottom",
      scrub: reduced ? false : 0.45,
      onUpdate: (self) => setProgress(self.progress),
    })

    return () => {
      trigger.kill()
    }
  }, [reduced])

  return (
    <StoryProgressProvider progress={progress}>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <div className="experience" ref={scroller}>
        <div className="experience__sticky">
          <Suspense fallback={<div className="scene-fallback" aria-hidden="true" />}>
            <SceneCanvas />
          </Suspense>
          <ProgressRail />
          <div className="atmosphere" aria-hidden="true" />
        </div>
        <main id="conteudo">
          <Story />
        </main>
      </div>
      <footer className="site-footer">
        <div className="footer-inner">
          <a href="#topo" className="brand" aria-label="Costa Dourada, início">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2.5S5.5 9.4 5.5 14a6.5 6.5 0 0 0 13 0C18.5 9.4 12 2.5 12 2.5z" />
            </svg>
            Costa Dourada
          </a>
          <nav className="footer-links" aria-label="Rodapé">
            <a href={IG} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
            <a href={WA} data-wa="contato">
              WhatsApp
            </a>
            <a href="/privacidade.html">Política de privacidade</a>
            <button type="button" className="footer-cookie" id="cookiePrefs">
              Preferências de cookies
            </button>
          </nav>
        </div>
        <p className="legal">
          © 2026 Água Mineral Costa Dourada · CNPJ 00.741.946/0001-09 · Maragogi, AL
        </p>
      </footer>
      <a className="wa-float" href={WA} data-wa="contato" aria-label="Falar com a Costa Dourada no WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
        </svg>
      </a>
      <Cookies />
    </StoryProgressProvider>
  )
}
