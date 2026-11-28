import { Collapsible } from "@base-ui/react/collapsible"
import {
  ArrowDown01Icon,
  BookOpen01Icon,
  GithubIcon,
  InformationCircleIcon,
  Mail01Icon,
  ScreenAddToHomeIcon,
  SmartPhone01Icon,
  SparklesIcon,
  SourceCodeIcon,
  UserGroupIcon,
  WhatsappIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react"

import {
  APP_TUTORIAL_PATH,
  CONTACT_URL,
  CONTRIBUTING_URL,
  OPEN_SOURCE_PATH,
  TEAM_PATH,
  WHATSAPP_URL,
} from "@/lib/links"
import { OpenAppButton } from "./OpenAppButton"
import { MenuHoverList } from "./MenuHoverList"
import { MOBILE_LANDING_QUERY } from "@/lib/landing-viewport"

const groups = [
  {
    id: "overview",
    label: "Qu’est-ce que c’est ?",
    icon: InformationCircleIcon,
  },
  { id: "about", label: "À propos", icon: UserGroupIcon },
  { id: "source", label: "Open source", icon: SourceCodeIcon },
] as const

type GroupId = (typeof groups)[number]["id"]
type MobileSection = GroupId | "launcher"

const overviewLinks = [
  {
    id: "fonctionnalites",
    label: "Ton quotidien scolaire",
    icon: BookOpen01Icon,
  },
  { id: "apercu", label: "Un coup d’œil dans l’app", icon: SmartPhone01Icon },
  { id: "comment-ca-marche", label: "Tes premiers pas", icon: SparklesIcon },
]

export function Header({
  homeHref = "#top",
  variant = "main",
}: {
  homeHref?: string
  variant?: "main" | "project"
}) {
  const headerRef = useRef<HTMLElement>(null)
  const [tone, setTone] = useState<"hero" | "light" | "footer">("hero")
  const [menu, setMenu] = useState<GroupId | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<MobileSection | null>(null)
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_LANDING_QUERY).matches
  )
  const closeTimer = useRef<number>(undefined)
  const NavGroup = isMobile ? Collapsible.Root : "div"
  const NavDropdown = isMobile ? Collapsible.Panel : "div"
  const sectionHref = (id: string) => `/?landing=1&section=${id}`
  const closeMenu = useCallback(() => {
    window.clearTimeout(closeTimer.current)
    setMenu(null)
    setMobileOpen(false)
  }, [])

  useEffect(() => {
    const viewport = window.matchMedia(MOBILE_LANDING_QUERY)
    const changeLayout = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
      closeMenu()
      setMobileSection(null)
    }
    viewport.addEventListener("change", changeLayout)
    return () => viewport.removeEventListener("change", changeLayout)
  }, [closeMenu])

  useEffect(() => {
    const header = headerRef.current
    const page = header?.closest(".landing-home")
    const hero = page?.querySelector(".landing-hero")
    if (!header || !page || !hero) return
    const footer = page.querySelector(".landing-footer")

    let heroCurveHeight = 0
    const updateTone = () => {
      const headerRect = header.getBoundingClientRect()
      const footerRect = footer?.getBoundingClientRect()
      if (
        footerRect &&
        footerRect.top < headerRect.bottom &&
        footerRect.bottom > headerRect.top
      ) {
        setTone("footer")
        return
      }
      const pastHero =
        hero.getBoundingClientRect().bottom <=
        headerRect.bottom + heroCurveHeight
      setTone(pastHero ? "light" : "hero")
    }
    const measureBoundary = () => {
      heroCurveHeight =
        Number.parseFloat(getComputedStyle(hero, "::before").height) || 0
      updateTone()
    }

    measureBoundary()
    const observer = new ResizeObserver(measureBoundary)
    observer.observe(header)
    observer.observe(hero)
    observer.observe(page)
    window.addEventListener("scroll", updateTone, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener("scroll", updateTone)
    }
  }, [])

  useEffect(() => {
    if (!menu && !mobileOpen) return
    const closeOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Element &&
        !headerRef.current?.contains(event.target) &&
        !event.target.closest(
          ".landing-launcher-menu, .landing-open-prompt, .landing-open-prompt__backdrop"
        )
      ) {
        closeMenu()
      }
    }
    document.addEventListener("pointerdown", closeOutside)
    return () => document.removeEventListener("pointerdown", closeOutside)
  }, [closeMenu, menu, mobileOpen])

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  const openSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    if (
      variant !== "main" ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey
    )
      return
    const section = document.getElementById(id)
    if (!section) return

    event.preventDefault()
    closeMenu()
    if (location.hash)
      history.replaceState(
        history.state,
        "",
        location.pathname + location.search
      )
    section.focus({ preventScroll: true })
    section.scrollIntoView()
  }

  return (
    <header
      ref={headerRef}
      className="landing-header"
      data-light={tone === "light" || undefined}
      data-over-footer={tone === "footer" || undefined}
      data-variant={variant}
      data-mobile-open={mobileOpen || undefined}
      onKeyDown={(event) => {
        if (mobileOpen && event.key === "Tab" && !event.defaultPrevented) {
          const links = Array.from(
            event.currentTarget.querySelectorAll<HTMLElement>(
              "a[href], button:not([disabled])"
            )
          ).filter(
            (item) => !item.closest("[inert]") && item.getClientRects().length
          )
          const first = links[0]
          const last = links.at(-1)
          if (event.shiftKey && event.target === first) {
            event.preventDefault()
            last?.focus()
          } else if (!event.shiftKey && event.target === last) {
            event.preventDefault()
            first?.focus()
          }
          return
        }
        if (
          event.key !== "Escape" ||
          event.defaultPrevented ||
          (!menu && !mobileOpen) ||
          !headerRef.current?.contains(event.target as Node)
        )
          return
        const trigger = headerRef.current?.querySelector<HTMLElement>(
          mobileOpen ? ".site-nav-toggle" : `[aria-controls="nav-${menu}"]`
        )
        closeMenu()
        trigger?.focus()
      }}
    >
      <div className="landing-header__inner landing-container">
        <a
          href={homeHref}
          className="landing-brand"
          aria-label="Accueil Scolup"
          onClick={closeMenu}
        >
          <img src="/logos/logo.svg" alt="" width={28} height={28} />
          Scolup
        </a>
        <div className="landing-header__actions">
          <button
            type="button"
            className="site-nav-toggle"
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={mobileOpen}
            aria-controls="site-nav"
            onClick={() => {
              if (mobileOpen) closeMenu()
              else setMobileOpen(true)
            }}
          >
            <span className="site-nav-toggle__icon" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
          <nav
            className="site-nav"
            id="site-nav"
            data-mobile-open={mobileOpen || undefined}
            aria-label="Navigation principale"
            inert={isMobile && !mobileOpen}
          >
            <div className="site-nav__links">
              {groups.map(({ id, label, icon }) => {
                const expanded = (isMobile ? mobileSection : menu) === id

                return (
                  <NavGroup
                    className="site-nav__group"
                    data-group={id}
                    key={id}
                    {...(isMobile && { open: expanded })}
                    onPointerEnter={(event) => {
                      if (event.pointerType === "mouse" && !isMobile) {
                        window.clearTimeout(closeTimer.current)
                        setMenu(id)
                      }
                    }}
                    onPointerLeave={(event) => {
                      if (
                        event.pointerType === "mouse" &&
                        !isMobile &&
                        !event.currentTarget.contains(document.activeElement)
                      ) {
                        window.clearTimeout(closeTimer.current)
                        closeTimer.current = window.setTimeout(
                          () =>
                            setMenu((current) =>
                              current === id ? null : current
                            ),
                          110
                        )
                      }
                    }}
                    onBlur={(event) => {
                      if (
                        !isMobile &&
                        !event.currentTarget.contains(event.relatedTarget)
                      )
                        setMenu((current) => (current === id ? null : current))
                    }}
                  >
                    <div className="site-nav__trigger">
                      {id === "overview" && !isMobile ? (
                        <a
                          href={sectionHref("fonctionnalites")}
                          onClick={(event) =>
                            openSection(event, "fonctionnalites")
                          }
                        >
                          <HugeiconsIcon
                            icon={icon}
                            size={18}
                            aria-hidden="true"
                          />
                          {label}
                        </a>
                      ) : null}
                      <button
                        type="button"
                        aria-label={
                          id === "overview" && !isMobile
                            ? "Afficher les sections de présentation"
                            : undefined
                        }
                        aria-expanded={expanded}
                        aria-controls={`nav-${id}`}
                        onClick={() => {
                          const setSection = isMobile
                            ? setMobileSection
                            : setMenu
                          setSection((current: MobileSection | null) =>
                            current === id ? null : id
                          )
                        }}
                      >
                        {(id !== "overview" || isMobile) && (
                          <>
                            <HugeiconsIcon
                              icon={icon}
                              size={18}
                              aria-hidden="true"
                            />
                            {label}
                          </>
                        )}
                        <HugeiconsIcon
                          className="site-nav__chevron"
                          icon={ArrowDown01Icon}
                          size={15}
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                    <NavDropdown
                      className="site-nav__dropdown"
                      id={`nav-${id}`}
                      data-open={expanded || undefined}
                      inert={!expanded}
                      {...(isMobile && { keepMounted: true })}
                      onClick={(event) => {
                        if (
                          event.target instanceof Element &&
                          event.target.closest("a")
                        )
                          closeMenu()
                      }}
                    >
                      <MenuHoverList open={expanded}>
                        {id === "overview" && (
                          <>
                            {overviewLinks.map(
                              ({
                                id: section,
                                label: title,
                                icon: sectionIcon,
                              }) => (
                                <a
                                  key={section}
                                  href={sectionHref(section)}
                                  onClick={(event) =>
                                    openSection(event, section)
                                  }
                                >
                                  <HugeiconsIcon
                                    icon={sectionIcon}
                                    size={18}
                                    aria-hidden="true"
                                  />
                                  {title}
                                </a>
                              )
                            )}
                            <hr />
                            <a href={APP_TUTORIAL_PATH}>
                              <HugeiconsIcon
                                icon={ScreenAddToHomeIcon}
                                size={18}
                                aria-hidden="true"
                              />
                              Ajouter à l’écran d’accueil
                            </a>
                          </>
                        )}
                        {id === "about" && (
                          <>
                            <a href={TEAM_PATH}>
                              <HugeiconsIcon
                                icon={UserGroupIcon}
                                size={18}
                                aria-hidden="true"
                              />{" "}
                              Qui sommes-nous ?
                            </a>
                            <hr />
                            <a href={WHATSAPP_URL}>
                              <HugeiconsIcon
                                icon={WhatsappIcon}
                                size={18}
                                aria-hidden="true"
                              />{" "}
                              Actualités sur WhatsApp
                            </a>
                            <a href={CONTACT_URL}>
                              <HugeiconsIcon
                                icon={Mail01Icon}
                                size={18}
                                aria-hidden="true"
                              />{" "}
                              Contact
                            </a>
                          </>
                        )}
                        {id === "source" && (
                          <>
                            <a href={OPEN_SOURCE_PATH}>
                              <HugeiconsIcon
                                icon={InformationCircleIcon}
                                size={18}
                                aria-hidden="true"
                              />{" "}
                              Open Source Initiative (OSI)
                            </a>
                            <hr />
                            <p className="site-nav__label">Contribuer</p>
                            <a href={CONTRIBUTING_URL}>
                              <HugeiconsIcon
                                icon={GithubIcon}
                                size={18}
                                aria-hidden="true"
                              />{" "}
                              Contribuer sur GitHub
                            </a>
                            <div
                              className="site-nav__disabled"
                              aria-disabled="true"
                            >
                              <HugeiconsIcon
                                icon={BookOpen01Icon}
                                size={18}
                                aria-hidden="true"
                              />
                              <span>
                                Documentation{" "}
                                <small>
                                  À venir avec DocsDirecte et Scolup Docs
                                </small>
                              </span>
                            </div>
                          </>
                        )}
                      </MenuHoverList>
                    </NavDropdown>
                  </NavGroup>
                )
              })}
            </div>
            <OpenAppButton
              inlineOptions={
                isMobile
                  ? {
                      open: mobileSection === "launcher",
                      onOpenChange: (open) =>
                        setMobileSection(open ? "launcher" : null),
                    }
                  : undefined
              }
            />
          </nav>
        </div>
      </div>
    </header>
  )
}
