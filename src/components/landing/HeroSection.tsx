import {
  Calendar02Icon,
  Chair02Icon,
  Comment03Icon,
  Home01Icon,
  LibraryIcon,
  Mortarboard01Icon,
  Search01Icon,
  StickyNote02Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useEffect, useRef } from "react"

import { Button } from "@/components/ui/button"
import { scrollToLandingSection } from "@/lib/landing-scroll"
import { MOBILE_LANDING_QUERY } from "@/lib/landing-viewport"
import { OpenAppLink } from "./OpenAppButton"

const leftIcons = {
  agenda: Calendar02Icon,
  homework: LibraryIcon,
  grades: Mortarboard01Icon,
  absences: Chair02Icon,
}
const rightIcons = {
  messages: Comment03Icon,
  home: Home01Icon,
  "post-its": StickyNote02Icon,
}

export function HeroSection() {
  const art = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const deviceArt = art.current
    if (!deviceArt) return

    const viewport = window.matchMedia(MOBILE_LANDING_QUERY)
    const preventPinch = (event: TouchEvent) => {
      if (event.touches.length > 1) event.preventDefault()
    }
    const preventGesture = (event: Event) => event.preventDefault()
    const stopListening = () => {
      deviceArt.removeEventListener("touchstart", preventPinch)
      deviceArt.removeEventListener("gesturestart", preventGesture)
    }
    const updateListeners = () => {
      if (!viewport.matches) {
        stopListening()
        return
      }
      deviceArt.addEventListener("touchstart", preventPinch, { passive: false })
      deviceArt.addEventListener("gesturestart", preventGesture, {
        passive: false,
      })
    }
    updateListeners()
    viewport.addEventListener("change", updateListeners)
    return () => {
      viewport.removeEventListener("change", updateListeners)
      stopListening()
    }
  }, [])

  return (
    <section className="landing-hero" aria-labelledby="hero-title">
      <img
        className="landing-hero__backdrop"
        src="/screenshots/Homepage.png"
        alt=""
        data-startup-image=""
      />
      <div ref={art} className="landing-hero__art">
        <div className="landing-hero__scene">
          <div className="landing-hero__device">
            <img
              className="landing-hero__image"
              src="/screenshots/scolup-iphone.png"
              alt="L'accueil de Scolup sur iPhone, avec les objectifs, les devoirs et les prochains cours"
              width={861}
              height={1827}
              fetchPriority="high"
              data-startup-image=""
            />
          </div>
          <div
            className="landing-hero__symbols"
            data-side="left"
            aria-hidden="true"
          >
            {Object.entries(leftIcons).map(([name, icon]) => (
              <HugeiconsIcon
                key={name}
                icon={icon}
                className="landing-hero__symbol"
                data-symbol={name}
                strokeWidth={2}
              />
            ))}
          </div>
          <div
            className="landing-hero__symbols"
            data-side="right"
            aria-hidden="true"
          >
            {Object.entries(rightIcons).map(([name, icon]) => (
              <HugeiconsIcon
                key={name}
                icon={icon}
                className="landing-hero__symbol"
                data-symbol={name}
                strokeWidth={2}
              />
            ))}
            <img
              className="landing-hero__symbol"
              data-symbol="ruby"
              src="/logos/ruby-outlined.svg"
              alt=""
              width={24}
              height={24}
              data-startup-image=""
            />
          </div>
        </div>
      </div>
      <div className="landing-hero__copy landing-container">
        <h1 id="hero-title">
          Gamifie ta <em>vie scolaire.</em>
        </h1>
        <p>
          Retrouve tes notes, tes cours et tes devoirs, relève des quêtes et
          gagne des rubis au fil de ta journée.
        </p>
        <div className="landing-hero__actions">
          <OpenAppLink />
          <Button
            variant="secondary"
            size="lg"
            nativeButton={false}
            render={
              <a
                href="#apercu"
                onClick={(event) => scrollToLandingSection(event, "apercu")}
              />
            }
          >
            <HugeiconsIcon
              icon={Search01Icon}
              data-icon="inline-start"
              aria-hidden="true"
            />
            Voir un aperçu
          </Button>
        </div>
        <div className="landing-hero__compatibility">
          Compatible avec
          <img
            src="/logos/ecoledirecte.svg"
            alt="ÉcoleDirecte"
            width={22}
            height={22}
          />
        </div>
      </div>
    </section>
  )
}
