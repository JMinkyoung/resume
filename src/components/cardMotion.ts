import type { PointerEvent } from 'react'

export function moveCard(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return
  const card = event.currentTarget
  const { left, top, width, height } = card.getBoundingClientRect()
  card.style.setProperty('--tilt-x', `${(0.5 - (event.clientY - top) / height) * 4}deg`)
  card.style.setProperty('--tilt-y', `${((event.clientX - left) / width - 0.5) * 4}deg`)
}

export function resetCard(event: PointerEvent<HTMLDivElement>) {
  event.currentTarget.style.removeProperty('--tilt-x')
  event.currentTarget.style.removeProperty('--tilt-y')
}
