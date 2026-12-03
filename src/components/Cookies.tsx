import { useEffect, useState } from "react"

const CONSENT_KEY = "cd-cookies"
const CONSENT_VERSION = "1"
const GA_ID = ""

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
    cdTrack?: (name: string, params?: Record<string, string>) => void
  }
}

function ensureGtag() {
  window.dataLayer = window.dataLayer || []
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args)
    }
  }
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  })
}

export function Cookies() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    ensureGtag()
    const saved = localStorage.getItem(CONSENT_KEY)
    if (!saved) {
      setOpen(true)
      return
    }
    try {
      const parsed = JSON.parse(saved) as { version?: string; choice?: string }
      if (parsed.version !== CONSENT_VERSION) {
        setOpen(true)
        return
      }
      if (parsed.choice === "yes") loadAnalytics()
    } catch {
      setOpen(true)
    }
  }, [])

  useEffect(() => {
    window.cdTrack = (name, params) => {
      if (GA_ID && window.gtag) window.gtag("event", name, params || {})
    }

    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null
      if (target?.closest?.("#cookiePrefs")) {
        setOpen(true)
        return
      }
      const wa = target?.closest?.("[data-wa]")
      if (!wa) return
      const which = wa.getAttribute("data-wa") || "whatsapp"
      window.cdTrack?.("whatsapp_click", { which })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  function loadAnalytics() {
    if (!GA_ID || document.getElementById("ga-script")) return
    const script = document.createElement("script")
    script.id = "ga-script"
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
    document.head.appendChild(script)
    window.gtag?.("js", new Date())
    window.gtag?.("config", GA_ID)
    window.gtag?.("consent", "update", {
      analytics_storage: "granted",
    })
  }

  function choose(choice: "yes" | "no") {
    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({ version: CONSENT_VERSION, choice, at: Date.now() })
    )
    if (choice === "yes") loadAnalytics()
    setOpen(false)
  }

  return (
    <>
      <div className="cookie-banner" role="region" aria-label="Aviso de cookies" hidden={!open}>
        <div className="cookie-banner__inner">
          <p>
            Usamos cookies para entender como o site é usado. Você pode aceitar a análise ou
            continuar só com o essencial.{" "}
            <a href="/privacidade.html">Política de privacidade</a>
          </p>
          <div className="cookie-banner__actions">
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => choose("no")}>
              Recusar
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => choose("yes")}>
              Aceitar
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
