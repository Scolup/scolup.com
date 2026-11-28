import { StrictMode, useEffect } from "react"
import { createRoot } from "react-dom/client"

import "./index.css"
import App from "./App.tsx"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { MOBILE_LANDING_QUERY } from "@/lib/landing-viewport"

const rootElement = document.getElementById("root")!
const startup = document.getElementById("scolup-startup")!

function Startup() {
  useEffect(() => {
    const mobileLanding =
      window.matchMedia(MOBILE_LANDING_QUERY).matches &&
      rootElement.querySelector(".landing-home")
    const images = mobileLanding
      ? mobileLanding.querySelectorAll("img")
      : rootElement.querySelectorAll<HTMLImageElement>("[data-startup-image]")
    let pending = true

    function revealPage() {
      if (!pending) return
      pending = false
      window.clearTimeout(timeout)
      startup.dataset.ready = ""
      startup.inert = true
      rootElement.inert = false
    }

    const timeout = window.setTimeout(revealPage, 15_000)
    const resources: Promise<unknown>[] = Array.from(images, (image) => {
      if (mobileLanding && image.loading === "lazy") image.loading = "eager"
      return image.decode()
    })
    if (mobileLanding) resources.push(document.fonts.ready)
    void Promise.allSettled(resources).then(revealPage)

    return () => {
      pending = false
      window.clearTimeout(timeout)
    }
  }, [])

  return null
}

createRoot(rootElement).render(
  <StrictMode>
    <ThemeProvider>
      <App />
      <Startup />
    </ThemeProvider>
  </StrictMode>
)
