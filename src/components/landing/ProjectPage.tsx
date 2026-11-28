import {
  ArrowUpRight01Icon,
  BookOpen01Icon,
  CodeIcon,
  GitPullRequestIcon,
  GithubIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useEffect, useLayoutEffect, useRef, useState } from "react"

import { CONTRIBUTING_URL, GITHUB_URL, PAGE_TITLES } from "@/lib/links"
import { getShuffledTeam } from "@/data/team"
import { Header } from "./Header"
import { TeamAvatar } from "./TeamAvatar"
import "./project-page.css"

function TeamContent() {
  const [team] = useState(getShuffledTeam)

  return (
    <ul className="project-team landing-container" aria-label="L’équipe Scolup">
      {team.map(({ name, description }) => (
        <li key={name}>
          <TeamAvatar name={name} />
          <div>
            <h2>{name}</h2>
            <p>{description}</p>
            <a
              className="project-page__text-link"
              href={`https://github.com/${name}`}
              aria-label={`GitHub de ${name}`}
            >
              <HugeiconsIcon icon={GithubIcon} size={19} aria-hidden="true" />
              GitHub
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                size={15}
                aria-hidden="true"
              />
            </a>
          </div>
        </li>
      ))}
    </ul>
  )
}

function SourceContent() {
  return (
    <>
      <div className="project-source landing-container">
        <section>
          <HugeiconsIcon icon={BookOpen01Icon} size={25} aria-hidden="true" />
          <h2>Qu’est-ce que l’OSI ?</h2>
          <p>
            L’Open Source Initiative définit les critères d’une licence open
            source. Ils couvrent notamment l’accès au code, le droit de le
            modifier et celui de le redistribuer.
          </p>
          <a
            className="project-page__text-link"
            href="https://opensource.org/osd"
          >
            Lire la définition
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              size={16}
              aria-hidden="true"
            />
          </a>
        </section>
        <section>
          <HugeiconsIcon icon={CodeIcon} size={25} aria-hidden="true" />
          <h2>Ce que l’AGPL permet</h2>
          <p>
            Tu peux utiliser, étudier, modifier et partager Scolup selon les
            conditions de la licence. Si tu proposes une version modifiée sur un
            réseau, les personnes qui l’utilisent doivent pouvoir obtenir son
            code source correspondant.
          </p>
          <a
            className="project-page__text-link"
            href="https://opensource.org/license/agpl-3.0"
          >
            Lire la licence AGPL v3
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              size={16}
              aria-hidden="true"
            />
          </a>
        </section>
      </div>
      <section className="project-contribute landing-container">
        <div>
          <HugeiconsIcon
            icon={GitPullRequestIcon}
            size={25}
            aria-hidden="true"
          />
          <h2>Contribuer à Scolup</h2>
          <p>
            Propose une amélioration, signale un bug ou envoie une modification
            sur GitHub.
          </p>
        </div>
        <a className="project-page__button" href={CONTRIBUTING_URL}>
          <HugeiconsIcon icon={GithubIcon} size={19} aria-hidden="true" />
          Guide de contribution
        </a>
      </section>
    </>
  )
}

export function ProjectPage({ page }: { page: "team" | "source" }) {
  const isTeam = page === "team"
  const title = isTeam ? "Qui sommes-nous ?" : "Scolup est open source."
  const heroRef = useRef<HTMLDivElement>(null)
  const copyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    document.title = PAGE_TITLES[page]
  }, [page])

  useLayoutEffect(() => {
    const hero = heroRef.current
    const copy = copyRef.current
    if (!hero || !copy) return

    const compactLayout = window.matchMedia("(max-width: 40rem)")
    const range = document.createRange()
    const alignArtwork = () => {
      if (!compactLayout.matches) return

      const bounds = hero.getBoundingClientRect()
      let textRight = bounds.left
      for (const element of copy.children) {
        if (element instanceof HTMLAnchorElement) {
          textRight = Math.max(textRight, element.getBoundingClientRect().right)
          continue
        }
        for (const node of element.childNodes) {
          range.selectNodeContents(node)
          for (const line of range.getClientRects()) {
            textRight = Math.max(textRight, line.right)
          }
        }
      }
      const center = (textRight + bounds.right) / 2 - bounds.left
      hero.style.setProperty("--project-art-center", `${center}px`)
    }

    alignArtwork()
    const observer = new ResizeObserver(alignArtwork)
    observer.observe(hero)
    observer.observe(copy)
    compactLayout.addEventListener("change", alignArtwork)
    window.addEventListener("resize", alignArtwork)
    document.fonts.addEventListener("loadingdone", alignArtwork)
    return () => {
      observer.disconnect()
      compactLayout.removeEventListener("change", alignArtwork)
      window.removeEventListener("resize", alignArtwork)
      document.fonts.removeEventListener("loadingdone", alignArtwork)
    }
  }, [page])

  return (
    <div className="landing project-page antialiased" data-page={page}>
      <a className="landing-skip" href="#contenu">
        Aller au contenu
      </a>
      <Header homeHref="/?landing=1" variant="project" />
      <main id="contenu" tabIndex={-1}>
        <div className="project-page__hero landing-container" ref={heroRef}>
          <div className="project-page__hero-copy" ref={copyRef}>
            <h1>
              {isTeam ? (
                <>
                  Qui <span>sommes-nous&nbsp;?</span>
                </>
              ) : (
                title
              )}
            </h1>
            <p className="project-page__intro">
              {isTeam
                ? "On construit Scolup pour rendre le quotidien scolaire plus simple, avec un peu de jeu."
                : "Le code de l’app est public et publié sous licence GNU AGPL v3, reconnue par l’Open Source Initiative (OSI)."}
            </p>
            {!isTeam && (
              <a className="project-page__button" href={GITHUB_URL}>
                <HugeiconsIcon icon={GithubIcon} size={19} aria-hidden="true" />
                Voir le code source
              </a>
            )}
          </div>
          {isTeam ? (
            <div className="project-page__art" aria-hidden="true">
              <img src="/logos/logo.svg" width={144} height={144} alt="" />
            </div>
          ) : (
            <a
              className="project-page__art project-page__art--source"
              href="https://opensource.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/logos/osi.svg"
                width={144}
                height={144}
                alt="Open Source Initiative"
              />
            </a>
          )}
        </div>
        {isTeam ? <TeamContent /> : <SourceContent />}
      </main>
    </div>
  )
}
