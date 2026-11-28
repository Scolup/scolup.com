import { Collapsible } from "@base-ui/react/collapsible"
import { Dialog } from "@base-ui/react/dialog"
import {
  ArrowDown01Icon,
  ArrowUp01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import { useRef, useState, type MouseEvent } from "react"

import { Button } from "@/components/ui/button"
import { Popover, PopoverTrigger } from "@/components/ui/popover"
import {
  APP_URL,
  getGoAppPreference,
  incrementOpenCount,
  setGoAppPreference,
} from "@/lib/go-app"

import { OpenAppOptions, OpenAppPopover } from "./OpenAppPopover"

export function OpenAppLink({ className }: { className?: string }) {
  return (
    <Button
      size="lg"
      className={className}
      nativeButton={false}
      render={<a href={APP_URL} />}
    >
      <img
        src="/logos/logo.svg"
        width={16}
        height={16}
        alt=""
        data-icon="inline-start"
      />
      Ouvrir Scolup
    </Button>
  )
}

export function OpenAppButton({
  inlineOptions,
}: {
  inlineOptions?: { open: boolean; onOpenChange: (open: boolean) => void }
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [promptOpen, setPromptOpen] = useState(false)
  const optionsRef = useRef<HTMLButtonElement>(null)
  const onceRef = useRef<HTMLAnchorElement>(null)
  const closeOptions = inlineOptions?.onOpenChange ?? setMenuOpen
  const Launcher = inlineOptions ? Collapsible.Root : "div"

  const handleBrowserOpen = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

    const count = incrementOpenCount()
    if (getGoAppPreference() || count !== 3) return

    event.preventDefault()
    closeOptions(false)
    setPromptOpen(true)
  }

  const optionsButton = (
    <Button
      ref={optionsRef}
      type="button"
      size="icon-lg"
      className="landing-launcher__options"
      aria-label="Options d'ouverture de Scolup"
      {...(inlineOptions && {
        "aria-expanded": inlineOptions.open,
        "aria-controls": "site-nav-launcher-options",
        onClick: () => inlineOptions.onOpenChange(!inlineOptions.open),
      })}
    >
      <HugeiconsIcon
        className="landing-launcher__chevron"
        icon={inlineOptions ? ArrowUp01Icon : ArrowDown01Icon}
        size={16}
        aria-hidden="true"
      />
    </Button>
  )

  return (
    <Launcher
      className="landing-launcher"
      data-inline={!!inlineOptions || undefined}
      {...(inlineOptions && { open: inlineOptions.open })}
    >
      <OpenAppLink className="landing-launcher__link" />
      {inlineOptions ? (
        <>
          {optionsButton}
          <Collapsible.Panel
            className="landing-launcher__inline-menu"
            id="site-nav-launcher-options"
            data-open={inlineOptions.open || undefined}
            inert={!inlineOptions.open}
            keepMounted
          >
            <OpenAppOptions
              open={inlineOptions.open}
              onBrowserOpen={handleBrowserOpen}
            />
          </Collapsible.Panel>
        </>
      ) : (
        <Popover open={menuOpen} onOpenChange={setMenuOpen}>
          <PopoverTrigger render={optionsButton} />
          <OpenAppPopover onBrowserOpen={handleBrowserOpen} />
        </Popover>
      )}
      <Dialog.Root open={promptOpen} onOpenChange={setPromptOpen}>
        <Dialog.Portal>
          <Dialog.Backdrop className="landing-open-prompt__backdrop" />
          <Dialog.Popup
            className="landing-open-prompt"
            initialFocus={onceRef}
            finalFocus={optionsRef}
          >
            <Dialog.Close
              className="landing-open-prompt__close"
              aria-label="Fermer"
            >
              <HugeiconsIcon icon={Cancel01Icon} size={20} aria-hidden="true" />
            </Dialog.Close>
            <img src="/logos/logo.svg" alt="" width={34} height={34} />
            <Dialog.Title>Tu ouvres souvent Scolup par ici</Dialog.Title>
            <Dialog.Description>
              Tu veux ouvrir l’app automatiquement quand tu visites scolup.com ?
            </Dialog.Description>
            <div className="landing-open-prompt__actions">
              <a href={APP_URL} ref={onceRef}>
                Ouvrir une fois
              </a>
              <a href={APP_URL} onClick={() => setGoAppPreference(true)}>
                Toujours ouvrir automatiquement
              </a>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </Launcher>
  )
}
