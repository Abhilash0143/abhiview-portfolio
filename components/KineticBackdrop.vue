<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import type * as ThreeNS from 'three'

const canvasRef = ref<HTMLCanvasElement | null>(null)
const railContainerRef = ref<HTMLDivElement | null>(null)
const droneRigRef = ref<HTMLDivElement | null>(null)
const droneCanvasRef = ref<HTMLCanvasElement | null>(null)
const trackTrailRef = ref<HTMLDivElement | null>(null)
const percentLabelRef = ref<HTMLSpanElement | null>(null)

// Mobile Horizontal Pen-Tool & Bezier Refs
const mobileRailRef = ref<HTMLDivElement | null>(null)
const mobileActivePathRef = ref<SVGPathElement | null>(null)
const mobilePenRigRef = ref<HTMLDivElement | null>(null)
const mobilePenIconRef = ref<HTMLDivElement | null>(null)
const mobileStageRef = ref(0)

let rafId = 0
let removeListeners: (() => void) | null = null
let disposeThree: (() => void) | null = null

interface KineticParticle {
  x: number
  y: number
  size: number
  alpha: number
  vx: number
  vy: number
  depth: number
  isSpark: boolean
  life?: number
}

interface BezierSample {
  x: number
  y: number
  angle: number
}

onMounted(async () => {
  const canvas = canvasRef.value
  if (!canvas) return
  const ctx = canvas.getContext('2d', { alpha: true })
  if (!ctx) return

  let width = 0
  let height = 0
  let railHeight = 400
  let railTop = 96
  let droneCenterX = window.innerWidth - 44
  let mobileRailWidth = Math.max(200, window.innerWidth - 24)

  // Pre-rendered amber glow sprite
  const mistSprite = document.createElement('canvas')
  mistSprite.width = 64
  mistSprite.height = 64
  const mCtx = mistSprite.getContext('2d')!
  const mg = mCtx.createRadialGradient(32, 32, 1, 32, 32, 32)
  mg.addColorStop(0, 'rgba(245, 158, 11, 0.85)')
  mg.addColorStop(0.45, 'rgba(212, 212, 216, 0.4)')
  mg.addColorStop(1, 'rgba(24, 24, 27, 0)')
  mCtx.fillStyle = mg
  mCtx.fillRect(0, 0, 64, 64)

  // =========================================================================
  // 1. MOBILE HORIZONTAL BEZIER LUT (Precomputed once, zero scroll DOM reads)
  // =========================================================================
  const mobilePath = mobileActivePathRef.value
  let mobileTotalLen = 360
  const LUT_STEPS = 180
  const mobileLut: BezierSample[] = []

  if (mobilePath) {
    mobileTotalLen = mobilePath.getTotalLength()
    mobilePath.style.strokeDasharray = `${mobileTotalLen}`
    mobilePath.style.strokeDashoffset = `${mobileTotalLen}`
    for (let i = 0; i <= LUT_STEPS; i++) {
      const dist = (i / LUT_STEPS) * mobileTotalLen
      const pt = mobilePath.getPointAtLength(dist)
      const ptPrev = mobilePath.getPointAtLength(Math.max(0, dist - 2))
      const ptNext = mobilePath.getPointAtLength(Math.min(mobileTotalLen, dist + 2))
      const angle = (Math.atan2(ptNext.y - ptPrev.y, ptNext.x - ptPrev.x) * 180) / Math.PI
      mobileLut.push({ x: pt.x, y: pt.y, angle })
    }
  }

  // =========================================================================
  // 2. DESKTOP / TABLET 3D COMPANION DRONE (Lazy-init when width >= 640px)
  // =========================================================================
  let droneInitialized = false
  let droneInitializing = false
  let droneGroup: ThreeNS.Group | null = null
  let leftRotor: ThreeNS.Group | null = null
  let rightRotor: ThreeNS.Group | null = null
  let eyeBarMesh: ThreeNS.Mesh | null = null
  let scanBeamMesh: ThreeNS.Mesh | null = null
  let scanBeamMat: ThreeNS.MeshBasicMaterial | null = null
  let droneRenderer: ThreeNS.WebGLRenderer | null = null
  let droneScene: ThreeNS.Scene | null = null
  let droneCamera: ThreeNS.PerspectiveCamera | null = null

  async function initDroneThreeIfNeeded() {
    if (droneInitialized || droneInitializing || window.innerWidth < 640 || !droneCanvasRef.value) return
    droneInitializing = true
    try {
      const THREE = await import('three')
      const { RoundedBoxGeometry } = await import('three/examples/jsm/geometries/RoundedBoxGeometry.js')

      const dSize = 96
      droneScene = new THREE.Scene()
      droneCamera = new THREE.PerspectiveCamera(34, 1, 0.1, 30)
      droneCamera.position.set(0.68, 0.72, 3.25)
      droneCamera.lookAt(0, -0.05, 0)

      droneRenderer = new THREE.WebGLRenderer({
        canvas: droneCanvasRef.value!,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
      droneRenderer.setSize(dSize, dSize, false)
      droneRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
      droneRenderer.toneMapping = THREE.ACESFilmicToneMapping
      droneRenderer.toneMappingExposure = 1.15

      droneScene.add(new THREE.AmbientLight(0xe4e4e7, 0.9))
      const key = new THREE.DirectionalLight(0xffffff, 2.4)
      key.position.set(2.5, 4, 3.5)
      droneScene.add(key)

      const amberRim = new THREE.PointLight(0xf59e0b, 3.2, 8)
      amberRim.position.set(-2.2, 1.5, -1.5)
      droneScene.add(amberRim)

      const skyFill = new THREE.PointLight(0x38bdf8, 1.6, 8)
      skyFill.position.set(2.2, 0.4, -1.2)
      droneScene.add(skyFill)

      const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.28, metalness: 0.18 })
      const titaniumMat = new THREE.MeshStandardMaterial({ color: 0x333745, roughness: 0.36, metalness: 0.5 })
      const visorMat = new THREE.MeshStandardMaterial({ color: 0x07080c, roughness: 0.12, metalness: 0.85 })
      const amberMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xf59e0b,
        emissiveIntensity: 1.9,
        roughness: 0.2,
      })
      const skyMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x38bdf8,
        emissiveIntensity: 1.5,
        roughness: 0.2,
      })
      const bladeMat = new THREE.MeshBasicMaterial({ color: 0xfde68a, transparent: true, opacity: 0.72 })

      droneGroup = new THREE.Group()
      droneScene.add(droneGroup)

      const corePod = new THREE.Mesh(new RoundedBoxGeometry(0.92, 0.54, 0.76, 5, 0.2), ceramicMat)
      droneGroup.add(corePod)

      const bellyPlate = new THREE.Mesh(new RoundedBoxGeometry(0.7, 0.18, 0.56, 3, 0.06), titaniumMat)
      bellyPlate.position.y = -0.24
      droneGroup.add(bellyPlate)

      const visor = new THREE.Mesh(new RoundedBoxGeometry(0.74, 0.3, 0.08, 4, 0.06), visorMat)
      visor.position.set(0, 0.02, 0.365)
      droneGroup.add(visor)

      eyeBarMesh = new THREE.Mesh(new RoundedBoxGeometry(0.42, 0.085, 0.03, 2, 0.035), amberMat)
      eyeBarMesh.position.set(0, 0.02, 0.405)
      droneGroup.add(eyeBarMesh)

      const antStem = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 0.22, 12), titaniumMat)
      antStem.position.set(0.24, 0.36, -0.05)
      antStem.rotation.z = -0.2
      droneGroup.add(antStem)

      const antTip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), skyMat)
      antTip.position.set(0.27, 0.48, -0.05)
      droneGroup.add(antTip)

      const makeRotorAssembly = (xPos: number) => {
        const arm = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.09, 0.14, 2, 0.03), titaniumMat)
        arm.position.set(xPos * 0.56, 0.04, 0)
        droneGroup!.add(arm)

        const pod = new THREE.Group()
        pod.position.set(xPos, 0.08, 0)
        droneGroup!.add(pod)

        const shroud = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.038, 12, 32), titaniumMat)
        shroud.rotation.x = Math.PI / 2
        pod.add(shroud)

        const trim = new THREE.Mesh(new THREE.TorusGeometry(0.305, 0.014, 8, 32), amberMat)
        trim.rotation.x = Math.PI / 2
        trim.position.y = -0.015
        pod.add(trim)

        pod.add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.09, 16), ceramicMat))

        const rotorSpin = new THREE.Group()
        const b1 = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.012, 0.065), bladeMat)
        const b2 = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.012, 0.52), bladeMat)
        rotorSpin.add(b1, b2)
        rotorSpin.position.y = 0.02
        pod.add(rotorSpin)

        return rotorSpin
      }

      leftRotor = makeRotorAssembly(-0.82)
      rightRotor = makeRotorAssembly(0.82)

      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.06, 20), amberMat)
      lens.position.y = -0.34
      droneGroup.add(lens)

      scanBeamMat = new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
      const coneGeo = new THREE.ConeGeometry(0.55, 0.95, 24, 1, true)
      coneGeo.translate(0, -0.475, 0)
      scanBeamMesh = new THREE.Mesh(coneGeo, scanBeamMat)
      scanBeamMesh.position.y = -0.35
      droneGroup.add(scanBeamMesh)

      droneInitialized = true
      disposeThree = () => {
        droneRenderer?.dispose()
      }
    } catch {
      // Safe fallback if WebGL is unavailable
    } finally {
      droneInitializing = false
    }
  }

  const measureLayout = () => {
    width = canvas.width = window.innerWidth
    height = canvas.height = window.innerHeight
    if (railContainerRef.value) {
      const rect = railContainerRef.value.getBoundingClientRect()
      if (rect.height > 0) {
        railHeight = rect.height
        railTop = rect.top
        droneCenterX = rect.left + rect.width / 2
      }
    }
    if (mobileRailRef.value) {
      const mRect = mobileRailRef.value.getBoundingClientRect()
      if (mRect.width > 0) {
        mobileRailWidth = mRect.width
      }
    } else {
      mobileRailWidth = Math.max(200, width - 24)
    }
    if (width >= 640) {
      void initDroneThreeIfNeeded()
    }
  }
  measureLayout()
  window.addEventListener('resize', measureLayout, { passive: true })
  const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measureLayout) : null
  if (ro && railContainerRef.value) ro.observe(railContainerRef.value)
  if (ro && mobileRailRef.value) ro.observe(mobileRailRef.value)

  let targetScroll = window.scrollY
  let smoothScroll = window.scrollY
  let smoothedVel = 0
  let smoothedSpeed = 0
  let direction = 1
  let pointerX = 0
  let pointerY = 0
  let currentPitchX = 0
  let currentBankZ = 0
  let currentYawY = -0.42
  let currentMobileTilt = -28
  let milestonePulse = 0
  let elapsed = 0
  let lastRoundedPct = -1
  let lastStage = -1

  const onScroll = () => {
    targetScroll = window.scrollY
  }
  const onMouseMove = (e: MouseEvent) => {
    pointerX = Math.max(-1, Math.min(1, (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1))
    pointerY = Math.max(-1, Math.min(1, (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1))
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('mousemove', onMouseMove, { passive: true })

  const particles: KineticParticle[] = []
  const lightOrbs = [
    { xRatio: 0.18, yRatio: 0.22, radius: 260, color: 'rgba(245, 158, 11, 0.042)', parallax: 0.18 },
    { xRatio: 0.82, yRatio: 0.48, radius: 300, color: 'rgba(56, 189, 248, 0.035)', parallax: -0.14 },
    { xRatio: 0.3, yRatio: 0.78, radius: 280, color: 'rgba(245, 158, 11, 0.038)', parallax: 0.22 },
  ]

  for (let i = 0; i < 22; i++) {
    particles.push({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      size: 16 + Math.random() * 34,
      alpha: 0.014 + Math.random() * 0.022,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.5) * 12,
      depth: 0.35 + Math.random() * 0.85,
      isSpark: i % 4 === 0,
    })
  }

  let exhaustAccum = 0
  const emitTrail = (x: number, y: number, speed: number, dt: number) => {
    if (speed < 22) return
    exhaustAccum += dt * Math.min(34, speed * 0.1)
    while (exhaustAccum >= 1) {
      exhaustAccum -= 1
      particles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y - direction * 16,
        size: 4 + Math.random() * 6,
        alpha: 0.32,
        vx: (Math.random() - 0.5) * 28,
        vy: -direction * (40 + Math.random() * 64),
        depth: 1.0,
        isSpark: Math.random() > 0.35,
        life: 1.0,
      })
    }
    if (particles.length > 74) {
      particles.splice(0, particles.length - 74)
    }
  }

  const checkpoints = document.querySelectorAll('[data-checkpoint]')
  let lastTime = performance.now()

  const animateScrollJourney = (now: number) => {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
    lastTime = now
    elapsed += dt

    const scrollLerp = 1 - Math.exp(-11.5 * dt)
    const prevSmooth = smoothScroll
    smoothScroll += (targetScroll - smoothScroll) * scrollLerp
    const instantVel = (smoothScroll - prevSmooth) / dt

    smoothedVel += (instantVel - smoothedVel) * (1 - Math.exp(-10 * dt))
    const rawSpeed = Math.abs(smoothedVel)
    smoothedSpeed += (rawSpeed - smoothedSpeed) * (1 - Math.exp(-9 * dt))

    if (Math.abs(smoothedVel) > 25) {
      direction = smoothedVel > 0 ? 1 : -1
    }

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - height)
    const progress = Math.min(1, Math.max(0, smoothScroll / maxScroll))
    const activeStage = Math.min(4, Math.floor(progress * 4.5))

    if (activeStage !== lastStage) {
      if (lastStage !== -1) milestonePulse = 1.0
      lastStage = activeStage
      mobileStageRef.value = activeStage
      checkpoints.forEach((dot, idx) => {
        dot.classList.toggle('active', idx <= activeStage)
      })
    }
    milestonePulse = Math.max(0, milestonePulse - dt * 2.2)

    if (width >= 640) {
      // TABLET & DESKTOP: 3D Companion Drone
      const droneYOffset = progress * railHeight

      if (droneRigRef.value && trackTrailRef.value) {
        droneRigRef.value.style.transform = `translate3d(-50%, ${droneYOffset.toFixed(2)}px, 0) translateY(-50%)`
        trackTrailRef.value.style.transform = `scaleY(${progress.toFixed(4)})`
      }

      if (droneGroup && droneRenderer && droneScene && droneCamera && leftRotor && rightRotor) {
        const targetPitch = (smoothedVel > 15 ? 0.34 : smoothedVel < -15 ? -0.32 : 0) * Math.min(1, smoothedSpeed / 450)
        const targetBank = Math.sin(elapsed * 2.1) * 0.08 + pointerX * 0.12
        const targetYaw = -0.38 + pointerX * 0.28 + Math.sin(elapsed * 0.9) * 0.08

        currentPitchX += (targetPitch - currentPitchX) * (1 - Math.exp(-9 * dt))
        currentBankZ += (targetBank - currentBankZ) * (1 - Math.exp(-8 * dt))
        currentYawY += (targetYaw - currentYawY) * (1 - Math.exp(-8 * dt))

        droneGroup.position.y = Math.sin(elapsed * 2.6) * 0.07 + milestonePulse * 0.06
        droneGroup.rotation.set(currentPitchX + pointerY * 0.14, currentYawY, currentBankZ)

        const rotorSpeed = 12 + Math.min(24, smoothedSpeed * 0.03)
        leftRotor.rotation.y += rotorSpeed * dt
        rightRotor.rotation.y -= rotorSpeed * dt

        const blink = elapsed % 4.5 > 4.36 ? 0.18 : 1
        if (eyeBarMesh) {
          eyeBarMesh.scale.y += (blink - eyeBarMesh.scale.y) * 0.45
        }
        if (scanBeamMesh && scanBeamMat) {
          const beamScale = 1 + Math.min(0.45, smoothedSpeed * 0.0007) + milestonePulse * 0.35
          scanBeamMesh.scale.set(1 + milestonePulse * 0.25, beamScale, 1 + milestonePulse * 0.25)
          scanBeamMat.opacity = 0.14 + Math.min(0.18, smoothedSpeed * 0.00025) + milestonePulse * 0.22
        }

        droneRenderer.render(droneScene, droneCamera)
      }

      const roundedPct = Math.round(progress * 100)
      if (percentLabelRef.value && roundedPct !== lastRoundedPct) {
        lastRoundedPct = roundedPct
        percentLabelRef.value.textContent = `${String(roundedPct).padStart(2, '0')}%`
      }

      emitTrail(droneCenterX, railTop + droneYOffset, smoothedSpeed, dt)
    } else if (mobilePath && mobileLut.length > 0 && mobilePenRigRef.value && mobilePenIconRef.value) {
      // MOBILE (< 640px): Horizontal Figma Pen-Tool & Bezier Wave
      mobilePath.style.strokeDashoffset = `${(mobileTotalLen * (1 - progress)).toFixed(2)}`

      const exactIdx = progress * LUT_STEPS
      const i0 = Math.min(LUT_STEPS, Math.floor(exactIdx))
      const i1 = Math.min(LUT_STEPS, i0 + 1)
      const frac = exactIdx - i0
      const sampleX = mobileLut[i0].x + (mobileLut[i1].x - mobileLut[i0].x) * frac
      const sampleY = mobileLut[i0].y + (mobileLut[i1].y - mobileLut[i0].y) * frac
      const tangentDeg = mobileLut[i0].angle + (mobileLut[i1].angle - mobileLut[i0].angle) * frac

      const penX = (sampleX / 360) * mobileRailWidth
      const penY = sampleY

      const targetTilt = (direction === 1 ? -28 : 22) + tangentDeg * 0.65 - Math.min(10, smoothedSpeed * 0.012) * direction
      currentMobileTilt += (targetTilt - currentMobileTilt) * (1 - Math.exp(-10 * dt))

      mobilePenRigRef.value.style.transform = `translate3d(${penX.toFixed(2)}px, ${penY.toFixed(2)}px, 0)`
      const hoverFloat = smoothedSpeed < 10 ? Math.sin(elapsed * 2.5) * 1.1 : 0
      mobilePenIconRef.value.style.transform = `translate3d(0, ${hoverFloat.toFixed(2)}px, 0) rotate(${currentMobileTilt.toFixed(2)}deg)`
    }

    ctx.clearRect(0, 0, width, height)

    lightOrbs.forEach((orb) => {
      const shiftY = (((smoothScroll * orb.parallax) % height) + height) % height
      const drawY = (orb.yRatio * height + shiftY * 0.5) % height
      const grad = ctx.createRadialGradient(orb.xRatio * width, drawY, 10, orb.xRatio * width, drawY, orb.radius)
      grad.addColorStop(0, orb.color)
      grad.addColorStop(1, 'rgba(10, 10, 12, 0)')
      ctx.fillStyle = grad
      ctx.beginPath()
      ctx.arc(orb.xRatio * width, drawY, orb.radius, 0, Math.PI * 2)
      ctx.fill()
    })

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i]
      p.x += p.vx * dt
      p.y += p.vy * dt - smoothedVel * 0.22 * dt * p.depth

      if (p.life !== undefined) {
        p.life -= dt * 1.9
        p.size += dt * 10
        if (p.life <= 0) {
          particles.splice(i, 1)
          continue
        }
      } else {
        if (p.y < -80) p.y = height + 80
        if (p.y > height + 80) p.y = -80
        if (p.x < -80) p.x = width + 80
        if (p.x > width + 80) p.x = -80
      }

      const currentAlpha = p.life !== undefined ? p.alpha * p.life : p.alpha

      if (p.isSpark) {
        ctx.strokeStyle =
          p.life !== undefined
            ? `rgba(251, 191, 36, ${Math.min(0.85, currentAlpha * 2.1)})`
            : `rgba(245, 158, 11, ${currentAlpha * 1.9})`
        ctx.lineWidth = p.life !== undefined ? 1.6 : 1.2
        ctx.lineCap = 'round'
        ctx.beginPath()
        ctx.moveTo(p.x, p.y)
        ctx.lineTo(p.x - p.vx * dt * 1.5, p.y + smoothedVel * 0.012 + direction * 5)
        ctx.stroke()
      } else {
        ctx.globalAlpha = Math.min(1, currentAlpha * 0.65)
        ctx.drawImage(mistSprite, p.x - p.size, p.y - p.size, p.size * 2, p.size * 2)
        ctx.globalAlpha = 1
      }
    }

    rafId = requestAnimationFrame(animateScrollJourney)
  }

  rafId = requestAnimationFrame(animateScrollJourney)

  removeListeners = () => {
    ro?.disconnect()
    window.removeEventListener('resize', measureLayout)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('mousemove', onMouseMove)
  }
})

onUnmounted(() => {
  if (rafId) cancelAnimationFrame(rafId)
  if (removeListeners) removeListeners()
  disposeThree?.()
})
</script>

<template>
  <!-- Fixed Architectural Grid & Kinetic Particle Canvas -->
  <div class="fixed inset-0 pointer-events-none z-0 editorial-grid" aria-hidden="true"></div>
  <canvas id="kinetic-canvas" ref="canvasRef" class="fixed inset-0 pointer-events-none z-0" aria-hidden="true"></canvas>

  <!-- Mobile (< 640px): Horizontal Figma Pen-Tool & Live Bezier Wave -->
  <div class="sm:hidden fixed top-16 left-0 right-0 h-5 z-30 px-3 pointer-events-none select-none" aria-hidden="true">
    <div ref="mobileRailRef" class="relative w-full h-full">
      <svg viewBox="0 0 360 20" preserveAspectRatio="none" class="w-full h-full overflow-visible">
        <defs>
          <linearGradient id="mobileBezierGrad" x1="0" y1="10" x2="360" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.35" />
            <stop offset="65%" stop-color="#F59E0B" stop-opacity="0.95" />
            <stop offset="100%" stop-color="#FDE68A" stop-opacity="1" />
          </linearGradient>
        </defs>

        <!-- Dim Dashed Blueprint Path -->
        <path
          d="M 0 10 C 45 4, 45 4, 90 10 C 135 16, 135 16, 180 10 C 225 4, 225 4, 270 10 C 315 16, 315 16, 360 10"
          fill="none"
          stroke="rgba(255, 255, 255, 0.1)"
          stroke-width="1.3"
          stroke-dasharray="3 3"
        />

        <!-- Active Drawn Amber Bezier Stroke -->
        <path
          ref="mobileActivePathRef"
          d="M 0 10 C 45 4, 45 4, 90 10 C 135 16, 135 16, 180 10 C 225 4, 225 4, 270 10 C 315 16, 315 16, 360 10"
          fill="none"
          stroke="url(#mobileBezierGrad)"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>

      <!-- 5 Vector Anchor Nodes along Mobile Wave -->
      <span
        v-for="(pos, idx) in [0, 25, 50, 75, 100]"
        :key="pos"
        :style="{ left: `${pos}%`, top: '50%' }"
        :class="[
          'absolute w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 rounded-[1px] border transition-colors',
          idx <= mobileStageRef ? 'bg-amber-500 border-amber-200 shadow-[0_0_6px_#F59E0B]' : 'bg-zinc-950 border-white/30',
        ]"
      ></span>

      <!-- Mini Pen Nib Gliding Along Mobile Bezier Curve -->
      <div
        ref="mobilePenRigRef"
        class="absolute top-0 left-0 will-change-transform"
        style="transform: translate3d(0px, 10px, 0)"
      >
        <span class="absolute -left-[3px] -top-[3px] w-1.5 h-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_#F59E0B]"></span>

        <div ref="mobilePenIconRef" class="origin-top-left will-change-transform" style="transform: rotate(-28deg)">
          <svg viewBox="0 0 36 44" class="w-4 h-5 -ml-[8px] -mt-[1px] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]" fill="none">
            <path d="M18 2 L29 19 L25 32 L11 32 L7 19 Z" fill="#1E2028" stroke="#F59E0B" stroke-width="2" stroke-linejoin="round" />
            <line x1="18" y1="2" x2="18" y2="17" stroke="#FDE68A" stroke-width="1.6" stroke-linecap="round" />
            <circle cx="18" cy="18.5" r="2.2" fill="#F59E0B" />
            <rect x="11.5" y="32" width="13" height="6" rx="1.5" fill="#CBD5E1" stroke="#334155" stroke-width="1" />
          </svg>
        </div>
      </div>
    </div>
  </div>

  <!-- Tablet & Desktop (>= 640px): 3D Companion Probe / Drone Rail -->
  <aside
    class="hidden sm:flex fixed right-2 xl:right-6 top-24 bottom-12 w-20 z-20 flex-col items-center pointer-events-none select-none"
    aria-hidden="true"
  >
    <div ref="railContainerRef" class="relative w-full h-full flex justify-center">
      <!-- Vertical Flight Path Line -->
      <div class="w-[2px] h-full bg-white/[0.08] rounded-full relative overflow-hidden">
        <div
          id="track-trail"
          ref="trackTrailRef"
          class="w-full h-full origin-top bg-gradient-to-b from-amber-500/25 via-amber-400 to-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.65)] will-change-transform"
          style="transform: scaleY(0)"
        ></div>
      </div>

      <!-- 5 Milestone Checkpoints -->
      <div
        v-for="pos in [0, 25, 50, 75, 100]"
        :key="pos"
        data-checkpoint
        :style="{ top: `${pos}%` }"
        class="milestone-dot absolute -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-zinc-950 border border-white/25"
      ></div>

      <!-- GPU-Composited 3D Drone Rig -->
      <div
        id="drone-rig"
        ref="droneRigRef"
        class="absolute top-0 left-1/2 flex flex-col items-center will-change-transform"
        style="transform: translate3d(-50%, 0px, 0) translateY(-50%)"
      >
        <canvas ref="droneCanvasRef" class="w-24 h-24 block"></canvas>

        <span
          id="scroll-percent-label"
          ref="percentLabelRef"
          class="-mt-2 px-2 py-0.5 rounded-md bg-zinc-950/90 border border-amber-500/30 font-mono text-[9px] font-semibold text-amber-400 tracking-wider shadow"
        >
          00%
        </span>
      </div>
    </div>
  </aside>
</template>
