// lava pals
// handles 'parallax' scrolling for the grid.

document.addEventListener("nav", () => {
  const root = document.getElementById("quartz-root")
  if (!root) return

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
  const speed = 0.1
  let frame: number | undefined

  const update = () => {
    frame = undefined
    const offset = reducedMotion.matches ? 0 : -window.scrollY * speed
    root.style.setProperty("--parallax-offset", `${offset}px`)
  }
  const scheduleUpdate = () => {
    if (frame === undefined) frame = requestAnimationFrame(update)
  }

  update()
  window.addEventListener("scroll", scheduleUpdate, { passive: true })
  reducedMotion.addEventListener("change", scheduleUpdate)
  window.addCleanup(() => {
    window.removeEventListener("scroll", scheduleUpdate)
    reducedMotion.removeEventListener("change", scheduleUpdate)
    if (frame !== undefined) cancelAnimationFrame(frame)
    root.style.removeProperty("--parallax-offset")
  })
})
