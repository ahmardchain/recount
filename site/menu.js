(function () {
  const nav = document.querySelector("#site-nav")
  const openBtn = document.querySelector(".menu-btn")
  const closeBtn = document.querySelector(".nav-close")
  const backdrop = document.querySelector(".nav-backdrop")
  if (!nav || !openBtn || !closeBtn || !backdrop) return

  const desktop = window.matchMedia("(min-width: 1200px)")
  let lastFocus = null

  function focusable() {
    return Array.from(nav.querySelectorAll("a, button")).filter(
      (el) => !el.hasAttribute("disabled") && el.offsetParent !== null
    )
  }

  function setOpen(open) {
    document.body.classList.toggle("nav-open", open)
    openBtn.setAttribute("aria-expanded", open ? "true" : "false")
    openBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu")
    backdrop.hidden = !open
    if (open) {
      lastFocus = document.activeElement
      const items = focusable()
      ;(items[0] || closeBtn).focus()
      document.addEventListener("keydown", onKey)
    } else {
      document.removeEventListener("keydown", onKey)
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus()
      lastFocus = null
    }
  }

  function onKey(event) {
    if (event.key === "Escape") {
      event.preventDefault()
      setOpen(false)
      return
    }
    if (event.key !== "Tab") return
    const items = focusable()
    if (items.length === 0) return
    const first = items[0]
    const last = items[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  openBtn.addEventListener("click", () => {
    setOpen(!document.body.classList.contains("nav-open"))
  })
  closeBtn.addEventListener("click", () => setOpen(false))
  backdrop.addEventListener("click", () => setOpen(false))
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (!desktop.matches) setOpen(false)
    })
  })
  desktop.addEventListener("change", (event) => {
    if (event.matches) setOpen(false)
  })
})()
