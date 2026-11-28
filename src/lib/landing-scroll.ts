import type { MouseEvent } from "react"

export function scrollToLandingSection(
  event: MouseEvent<HTMLAnchorElement>,
  id: string
): boolean {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey
  )
    return false

  const target = document.getElementById(id)
  if (!target) return false

  event.preventDefault()
  const url = new URL(window.location.href)
  if (url.hash) {
    url.hash = ""
    history.replaceState(history.state, "", url)
  }
  target.focus({ preventScroll: true })
  target.scrollIntoView()
  return true
}
