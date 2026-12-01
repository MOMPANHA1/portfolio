<script setup>
/**
 * "Particles — precise technical lines" background:
 * small nodes drifting slowly, joined by hairlines when they are close.
 * Canvas-based, theme-aware, pauses off-screen and stays still for
 * users who prefer reduced motion.
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useTheme } from '@/composables/useTheme'

const props = defineProps({
  density: { type: Number, default: 1 }, // multiplier on the node count
  linkDistance: { type: Number, default: 140 }, // px — max length of a connecting line
})

const canvas = ref(null)
const { isDark } = useTheme()

let ctx, width, height, dpr, nodes = [], rafId = 0, running = false, observer, resizeObserver
let color = '30, 30, 30'
const pointer = { x: -9999, y: -9999 }
const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Read the current --ink token so lines follow light / dark mode
function readColor() {
  const hex = getComputedStyle(document.documentElement).getPropertyValue('--ink').trim().replace('#', '')
  const n = parseInt(hex.length === 3 ? hex.replace(/./g, '$&$&') : hex, 16)
  if (!Number.isNaN(n)) color = `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`
}

function seed() {
  // Roughly one node per 11,000 px², capped so large screens stay light
  const count = Math.min(140, Math.round(((width * height) / 11000) * props.density))
  nodes = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.25,
    vy: (Math.random() - 0.5) * 0.25,
    r: Math.random() * 1.2 + 0.6,
  }))
}

function resize() {
  const el = canvas.value
  if (!el) return
  const rect = el.parentElement.getBoundingClientRect()
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  width = rect.width
  height = rect.height
  el.width = width * dpr
  el.height = height * dpr
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  seed()
  draw()
}

function draw() {
  const max = props.linkDistance
  const max2 = max * max
  ctx.clearRect(0, 0, width, height)
  ctx.lineWidth = 0.6

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i]
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j]
      const dx = a.x - b.x
      const dy = a.y - b.y
      const d2 = dx * dx + dy * dy
      if (d2 < max2) {
        ctx.strokeStyle = `rgba(${color}, ${(1 - Math.sqrt(d2) / max) * 0.22})`
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
    }
    // Faint link to the cursor for a little interactivity
    const px = a.x - pointer.x
    const py = a.y - pointer.y
    const p2 = px * px + py * py
    if (p2 < max2 * 1.4) {
      ctx.strokeStyle = `rgba(${color}, ${(1 - Math.sqrt(p2) / (max * 1.18)) * 0.3})`
      ctx.beginPath()
      ctx.moveTo(a.x, a.y)
      ctx.lineTo(pointer.x, pointer.y)
      ctx.stroke()
    }
  }

  ctx.fillStyle = `rgba(${color}, 0.55)`
  for (const n of nodes) {
    ctx.beginPath()
    ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2)
    ctx.fill()
  }
}

function step() {
  for (const n of nodes) {
    n.x += n.vx
    n.y += n.vy
    if (n.x < 0 || n.x > width) n.vx *= -1
    if (n.y < 0 || n.y > height) n.vy *= -1
  }
  draw()
  rafId = requestAnimationFrame(step)
}

function start() {
  if (running || reduceMotion) return
  running = true
  rafId = requestAnimationFrame(step)
}
function stop() {
  running = false
  cancelAnimationFrame(rafId)
}

function onPointerMove(e) {
  const rect = canvas.value.getBoundingClientRect()
  pointer.x = e.clientX - rect.left
  pointer.y = e.clientY - rect.top
  if (reduceMotion) draw()
}
function onPointerLeave() {
  pointer.x = pointer.y = -9999
  if (reduceMotion) draw()
}

onMounted(() => {
  ctx = canvas.value.getContext('2d')
  readColor()
  resize()

  resizeObserver = new ResizeObserver(resize)
  resizeObserver.observe(canvas.value.parentElement)

  // Only animate while the section is visible
  observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
  observer.observe(canvas.value)

  const host = canvas.value.parentElement.parentElement
  host.addEventListener('pointermove', onPointerMove)
  host.addEventListener('pointerleave', onPointerLeave)
})

watch(isDark, () => {
  // Wait for the .dark class to flip before reading the token
  requestAnimationFrame(() => {
    readColor()
    draw()
  })
})

onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  resizeObserver?.disconnect()
  const host = canvas.value?.parentElement?.parentElement
  host?.removeEventListener('pointermove', onPointerMove)
  host?.removeEventListener('pointerleave', onPointerLeave)
})
</script>

<template>
  <canvas ref="canvas" aria-hidden="true" class="absolute inset-0 h-full w-full" />
</template>
