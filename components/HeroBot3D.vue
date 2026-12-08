<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type * as ThreeNS from 'three'

type ScreenMode = 'code' | 'ui' | 'brand'

const mountRef = ref<HTMLElement | null>(null)
const isDragging = ref(false)
const webglReady = ref(false)
const isGreeting = ref(false)

let cleanupFn: (() => void) | null = null
let greetTimer: ReturnType<typeof setTimeout> | null = null

onMounted(async () => {
  const container = mountRef.value
  if (!container) return

  const THREE = await import('three')
  const { RoundedBoxGeometry } = await import('three/examples/jsm/geometries/RoundedBoxGeometry.js')

  const width = container.clientWidth || 460
  const height = container.clientHeight || 430

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 100)
  camera.position.set(0.06, 1.48, 5.15)
  camera.lookAt(0.04, 0.52, 0)

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.12
  container.appendChild(renderer.domElement)

  // Studio Three-Point Lighting
  const ambientLight = new THREE.AmbientLight(0xe4e4e7, 0.88)
  scene.add(ambientLight)

  const keyLight = new THREE.DirectionalLight(0xffffff, 2.35)
  keyLight.position.set(3.2, 5.4, 4.4)
  scene.add(keyLight)

  const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.9)
  fillLight.position.set(-3.8, 2.4, 2.5)
  scene.add(fillLight)

  const rimLight = new THREE.PointLight(0xf59e0b, 3.2, 10)
  rimLight.position.set(-2.4, 2.6, -2.2)
  scene.add(rimLight)

  const laptopGlowLight = new THREE.PointLight(0xfbbf24, 1.4, 3.2)
  laptopGlowLight.position.set(0.42, 0.35, 0.45)
  scene.add(laptopGlowLight)

  // Clean Hardware Materials
  const ceramicMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    roughness: 0.28,
    metalness: 0.15,
  })
  const titaniumMat = new THREE.MeshStandardMaterial({
    color: 0x333745,
    roughness: 0.38,
    metalness: 0.45,
  })
  const aluminumMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    roughness: 0.24,
    metalness: 0.72,
  })
  const deskMat = new THREE.MeshStandardMaterial({
    color: 0x13151c,
    roughness: 0.55,
    metalness: 0.2,
  })
  const visorMat = new THREE.MeshStandardMaterial({
    color: 0x07080c,
    roughness: 0.1,
    metalness: 0.85,
  })
  const amberEmissiveMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xf59e0b,
    emissiveIntensity: 1.8,
    roughness: 0.2,
  })
  const skyEmissiveMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.4,
    roughness: 0.2,
  })

  function addConnectedLimb(
    parent: ThreeNS.Group,
    pStart: [number, number, number],
    pEnd: [number, number, number],
    radius: number,
    mat: ThreeNS.Material,
  ) {
    const v1 = new THREE.Vector3(...pStart)
    const v2 = new THREE.Vector3(...pEnd)
    const dir = v2.clone().sub(v1)
    const len = dir.length()
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.92, len, 18), mat)
    seg.position.copy(v1).add(v2).multiplyScalar(0.5)
    seg.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize())
    parent.add(seg)

    const joint = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.12, 18, 18), titaniumMat)
    joint.position.copy(v2)
    parent.add(joint)
  }

  // Master Stage Root
  const stageRoot = new THREE.Group()
  stageRoot.rotation.y = -0.14
  scene.add(stageRoot)

  // 1. Sleek Rounded Studio Desk Pad
  const deskGroup = new THREE.Group()
  deskGroup.position.set(0.05, -0.42, 0.05)
  stageRoot.add(deskGroup)

  const deskPad = new THREE.Mesh(new RoundedBoxGeometry(2.75, 0.08, 1.72, 4, 0.035), deskMat)
  deskGroup.add(deskPad)

  const deskBezel = new THREE.Mesh(new RoundedBoxGeometry(2.79, 0.03, 1.76, 4, 0.02), titaniumMat)
  deskBezel.position.y = -0.025
  deskGroup.add(deskBezel)

  const deskLedStrip = new THREE.Mesh(new RoundedBoxGeometry(0.9, 0.018, 0.025, 2, 0.008), amberEmissiveMat)
  deskLedStrip.position.set(0, 0.025, 0.86)
  deskGroup.add(deskLedStrip)

  // 2. Companion Robot Rig (Feet planted on desk; Legs telescope smoothly when standing!)
  const botGroup = new THREE.Group()
  botGroup.position.set(-0.34, -0.38, -0.14)
  botGroup.rotation.y = 0.24
  stageRoot.add(botGroup)

  // Grounded Feet on Desk Pad
  const footGeo = new RoundedBoxGeometry(0.22, 0.14, 0.32, 4, 0.06)
  const leftFoot = new THREE.Mesh(footGeo, ceramicMat)
  leftFoot.position.set(-0.21, 0.07, 0.1)
  botGroup.add(leftFoot)

  const rightFoot = new THREE.Mesh(footGeo, ceramicMat)
  rightFoot.position.set(0.21, 0.07, 0.1)
  botGroup.add(rightFoot)

  // Telescoping Standing Legs anchored at Foot Tops (y = 0.07)
  const legGeo = new THREE.CylinderGeometry(0.095, 0.08, 0.36, 18)
  legGeo.translate(0, 0.18, 0) // pivot at base y = 0

  const leftLegPivot = new THREE.Group()
  leftLegPivot.position.set(-0.21, 0.07, 0.03)
  leftLegPivot.scale.y = 0.05
  botGroup.add(leftLegPivot)
  leftLegPivot.add(new THREE.Mesh(legGeo, titaniumMat))

  const rightLegPivot = new THREE.Group()
  rightLegPivot.position.set(0.21, 0.07, 0.03)
  rightLegPivot.scale.y = 0.05
  botGroup.add(rightLegPivot)
  rightLegPivot.add(new THREE.Mesh(legGeo, titaniumMat))

  // Upper Body Group (Lifts cleanly upward when standing up)
  const upperBodyGroup = new THREE.Group()
  botGroup.add(upperBodyGroup)

  // Hip Base
  const hipBase = new THREE.Mesh(new RoundedBoxGeometry(0.72, 0.2, 0.54, 4, 0.08), titaniumMat)
  hipBase.position.set(0, 0.1, 0)
  upperBodyGroup.add(hipBase)

  // Torso Body
  const torso = new THREE.Mesh(new RoundedBoxGeometry(0.76, 0.66, 0.54, 5, 0.16), ceramicMat)
  torso.position.set(0, 0.48, 0)
  upperBodyGroup.add(torso)

  const chestPlate = new THREE.Mesh(new RoundedBoxGeometry(0.4, 0.2, 0.06, 3, 0.025), titaniumMat)
  chestPlate.position.set(0, 0.5, 0.255)
  upperBodyGroup.add(chestPlate)

  const chestLed = new THREE.Mesh(new RoundedBoxGeometry(0.14, 0.032, 0.025, 2, 0.012), amberEmissiveMat)
  chestLed.position.set(0, 0.5, 0.285)
  upperBodyGroup.add(chestLed)

  // Neck Collar
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.17, 0.16, 24), titaniumMat)
  neck.position.set(0, 0.85, 0)
  upperBodyGroup.add(neck)

  // 3. Head Rig (Tracks Cursor)
  const headGroup = new THREE.Group()
  headGroup.position.set(0, 1.24, 0.02)
  upperBodyGroup.add(headGroup)

  const headShell = new THREE.Mesh(new RoundedBoxGeometry(1.04, 0.74, 0.68, 6, 0.21), ceramicMat)
  headGroup.add(headShell)

  const visorBezel = new THREE.Mesh(new RoundedBoxGeometry(0.84, 0.52, 0.08, 4, 0.08), visorMat)
  visorBezel.position.set(0, 0, 0.325)
  headGroup.add(visorBezel)

  // OLED Animated Face CanvasTexture
  const faceCanvas = document.createElement('canvas')
  faceCanvas.width = 256
  faceCanvas.height = 160
  const fCtx = faceCanvas.getContext('2d')!
  const faceTexture = new THREE.CanvasTexture(faceCanvas)
  faceTexture.colorSpace = THREE.SRGBColorSpace

  const facePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.74, 0.44),
    new THREE.MeshBasicMaterial({ map: faceTexture }),
  )
  facePlane.position.set(0, 0, 0.367)
  headGroup.add(facePlane)

  // Studio Headphones
  const earCupGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.1, 28)
  const earLeft = new THREE.Mesh(earCupGeo, titaniumMat)
  earLeft.rotation.z = Math.PI / 2
  earLeft.position.set(-0.54, 0, 0)
  headGroup.add(earLeft)

  const earRight = new THREE.Mesh(earCupGeo, titaniumMat)
  earRight.rotation.z = Math.PI / 2
  earRight.position.set(0.54, 0, 0)
  headGroup.add(earRight)

  const earRingGeo = new THREE.TorusGeometry(0.11, 0.016, 12, 32)
  const earRingLeft = new THREE.Mesh(earRingGeo, amberEmissiveMat)
  earRingLeft.rotation.y = Math.PI / 2
  earRingLeft.position.set(-0.59, 0, 0)
  headGroup.add(earRingLeft)

  const earRingRight = new THREE.Mesh(earRingGeo, amberEmissiveMat)
  earRingRight.rotation.y = Math.PI / 2
  earRingRight.position.set(0.59, 0, 0)
  headGroup.add(earRingRight)

  const headband = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.032, 14, 48, Math.PI), titaniumMat)
  headband.position.y = 0.03
  headGroup.add(headband)

  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.026, 0.2, 12), titaniumMat)
  antenna.position.set(0.32, 0.44, -0.02)
  antenna.rotation.z = -0.22
  headGroup.add(antenna)

  const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.052, 16, 16), skyEmissiveMat)
  antennaTip.position.set(0.35, 0.55, -0.02)
  headGroup.add(antennaTip)

  // 4. Connected Articulated Arms
  // Left Arm (raises up and waves cleanly side-to-side when greeting!)
  const leftArmRoot = new THREE.Group()
  leftArmRoot.position.set(-0.44, 0.68, 0.02)
  upperBodyGroup.add(leftArmRoot)

  leftArmRoot.add(new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), titaniumMat))
  addConnectedLimb(leftArmRoot, [0, 0, 0], [-0.14, -0.22, 0.08], 0.068, ceramicMat)
  addConnectedLimb(leftArmRoot, [-0.14, -0.22, 0.08], [-0.04, -0.42, 0.28], 0.062, ceramicMat)

  // Right Arm (types on laptop while seated; relaxes neatly when standing)
  const rightArmRoot = new THREE.Group()
  rightArmRoot.position.set(0.44, 0.68, 0.02)
  upperBodyGroup.add(rightArmRoot)

  rightArmRoot.add(new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), titaniumMat))
  addConnectedLimb(rightArmRoot, [0, 0, 0], [0.18, -0.24, 0.16], 0.068, ceramicMat)
  addConnectedLimb(rightArmRoot, [0.18, -0.24, 0.16], [0.24, -0.44, 0.42], 0.062, ceramicMat)

  // 5. Sleek Aluminum Laptop on Desk (Auto-looping display animations)
  const laptopGroup = new THREE.Group()
  laptopGroup.position.set(0.56, -0.38, 0.3)
  laptopGroup.rotation.y = -0.58
  stageRoot.add(laptopGroup)

  const laptopBase = new THREE.Mesh(new RoundedBoxGeometry(1.12, 0.045, 0.76, 3, 0.018), aluminumMat)
  laptopBase.position.y = 0.022
  laptopGroup.add(laptopBase)

  const keyboardPad = new THREE.Mesh(new RoundedBoxGeometry(0.94, 0.012, 0.36, 2, 0.005), titaniumMat)
  keyboardPad.position.set(0, 0.046, -0.08)
  laptopGroup.add(keyboardPad)

  const trackpad = new THREE.Mesh(new RoundedBoxGeometry(0.32, 0.01, 0.19, 2, 0.005), visorMat)
  trackpad.position.set(0, 0.046, 0.21)
  laptopGroup.add(trackpad)

  const screenCanvas = document.createElement('canvas')
  screenCanvas.width = 512
  screenCanvas.height = 320
  const sCtx = screenCanvas.getContext('2d')!
  const screenTexture = new THREE.CanvasTexture(screenCanvas)
  screenTexture.colorSpace = THREE.SRGBColorSpace

  const lidPivot = new THREE.Group()
  lidPivot.position.set(0, 0.042, -0.355)
  lidPivot.rotation.x = -0.26
  laptopGroup.add(lidPivot)

  const lidShell = new THREE.Mesh(new RoundedBoxGeometry(1.12, 0.72, 0.032, 3, 0.014), aluminumMat)
  lidShell.position.set(0, 0.36, 0)
  lidPivot.add(lidShell)

  const screenBezel = new THREE.Mesh(new RoundedBoxGeometry(1.06, 0.66, 0.014, 2, 0.008), visorMat)
  screenBezel.position.set(0, 0.36, 0.014)
  lidPivot.add(screenBezel)

  const screenMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(0.99, 0.59),
    new THREE.MeshBasicMaterial({ map: screenTexture }),
  )
  screenMesh.position.set(0, 0.36, 0.022)
  lidPivot.add(screenMesh)

  const rearEmblem = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 12, 24), amberEmissiveMat)
  rearEmblem.position.set(0, 0.37, -0.018)
  lidPivot.add(rearEmblem)

  function drawBotFace(lookX: number, lookY: number, blinkProgress: number, greetFactor: number) {
    fCtx.fillStyle = '#07080C'
    fCtx.fillRect(0, 0, 256, 160)

    const gx = lookX * 14
    const gy = lookY * 9
    const eyeY = 74 + gy

    fCtx.fillStyle = '#F59E0B'
    fCtx.strokeStyle = '#F59E0B'
    fCtx.lineCap = 'round'

    if (greetFactor > 0.35) {
      fCtx.lineWidth = 11
      ;[82 + gx, 174 + gx].forEach((cx) => {
        fCtx.beginPath()
        fCtx.arc(cx, eyeY + 8, 22, Math.PI * 1.15, Math.PI * 1.85)
        fCtx.stroke()
      })
    } else if (blinkProgress > 0.5) {
      fCtx.fillRect(62 + gx, eyeY - 3, 40, 6)
      fCtx.fillRect(154 + gx, eyeY - 3, 40, 6)
    } else {
      ;[82 + gx, 174 + gx].forEach((cx) => {
        fCtx.beginPath()
        fCtx.roundRect(cx - 17, eyeY - 24, 34, 48, 17)
        fCtx.fill()
      })
      fCtx.fillStyle = '#FEF3C7'
      fCtx.beginPath()
      fCtx.arc(76 + gx, eyeY - 10, 5, 0, Math.PI * 2)
      fCtx.arc(168 + gx, eyeY - 10, 5, 0, Math.PI * 2)
      fCtx.fill()
    }

    fCtx.strokeStyle = '#F59E0B'
    fCtx.lineWidth = greetFactor > 0.35 ? 8 : 6
    fCtx.beginPath()
    fCtx.arc(128 + gx * 0.7, 108 + gy * 0.5, greetFactor > 0.35 ? 26 : 22, Math.PI * 0.16, Math.PI * 0.84)
    fCtx.stroke()

    faceTexture.needsUpdate = true
  }

  function drawLaptopScreen(t: number) {
    // Auto-cycle continuously between Code (0..3.6s), UI Wireframes (3.6..7.2s), Brand Palette (7.2..10.8s)
    const loopDuration = 3.6
    const modes: ScreenMode[] = ['code', 'ui', 'brand']
    const modeIdx = Math.floor(t / loopDuration) % modes.length
    const mode = modes[modeIdx]
    const localT = t % loopDuration

    sCtx.fillStyle = '#09090D'
    sCtx.fillRect(0, 0, 512, 320)

    sCtx.fillStyle = '#14151C'
    sCtx.fillRect(0, 0, 512, 34)
    sCtx.fillStyle = '#EF4444'
    sCtx.beginPath()
    sCtx.arc(20, 17, 5, 0, Math.PI * 2)
    sCtx.fill()
    sCtx.fillStyle = '#F59E0B'
    sCtx.beginPath()
    sCtx.arc(38, 17, 5, 0, Math.PI * 2)
    sCtx.fill()
    sCtx.fillStyle = '#10B981'
    sCtx.beginPath()
    sCtx.arc(56, 17, 5, 0, Math.PI * 2)
    sCtx.fill()

    sCtx.font = 'bold 13px monospace'
    sCtx.fillStyle = '#A1A1AA'
    sCtx.fillText(mode === 'code' ? 'App.vue — TypeScript' : mode === 'ui' ? 'Wireframes.fig' : 'BrandMarks.svg', 82, 21)

    if (mode === 'code') {
      const codeLines = [
        { c: '#F59E0B', text: 'export function launchSite() {' },
        { c: '#38BDF8', text: '  const ui = designInFigma()' },
        { c: '#E4E4E7', text: '  const app = buildNuxt(ui)' },
        { c: '#34D399', text: '  verifySEOAndSpeed(app)' },
        { c: '#F59E0B', text: '  return deployLive(app)' },
        { c: '#A1A1AA', text: '}' },
      ]
      const visibleChars = Math.floor(localT * 62)
      let consumed = 0

      sCtx.font = '16px monospace'
      codeLines.forEach((line, idx) => {
        const y = 76 + idx * 34
        sCtx.fillStyle = '#52525B'
        sCtx.fillText(`0${idx + 1}`, 24, y)

        const sliceLen = Math.max(0, Math.min(line.text.length, visibleChars - consumed))
        const partial = line.text.slice(0, sliceLen)
        sCtx.fillStyle = line.c
        sCtx.fillText(partial, 62, y)

        if (sliceLen > 0 && sliceLen < line.text.length && Math.floor(t * 4) % 2 === 0) {
          sCtx.fillStyle = '#F59E0B'
          sCtx.fillRect(62 + sliceLen * 9.6, y - 14, 9, 18)
        }
        consumed += line.text.length
      })
      laptopGlowLight.color.setHex(0xf59e0b)
    } else if (mode === 'ui') {
      sCtx.strokeStyle = '#27272A'
      sCtx.lineWidth = 2
      sCtx.strokeRect(28, 56, 456, 56)
      sCtx.fillStyle = '#F59E0B'
      sCtx.fillRect(46, 74, 110, 18)
      sCtx.fillStyle = '#38BDF8'
      sCtx.fillRect(380, 72, 84, 22)

      const highlighted = Math.floor(localT * 1.6) % 3
      for (let i = 0; i < 3; i++) {
        const x = 28 + i * 158
        sCtx.fillStyle = '#14151C'
        sCtx.fillRect(x, 134, 140, 148)
        sCtx.strokeStyle = i === highlighted ? '#F59E0B' : '#27272A'
        sCtx.strokeRect(x, 134, 140, 148)
        sCtx.fillStyle = i === 1 ? '#F59E0B' : '#38BDF8'
        sCtx.fillRect(x + 16, 154, 42, 8)
        sCtx.fillStyle = '#3F3F46'
        sCtx.fillRect(x + 16, 178, 104, 12)
        sCtx.fillRect(x + 16, 200, 82, 10)
        sCtx.fillRect(x + 16, 240, 104, 24)
      }
      laptopGlowLight.color.setHex(0x38bdf8)
    } else {
      const pulse = 56 + Math.sin(t * 4) * 4
      sCtx.fillStyle = '#F59E0B'
      sCtx.beginPath()
      sCtx.arc(140, 165, pulse, 0, Math.PI * 2)
      sCtx.fill()

      sCtx.fillStyle = '#09090D'
      sCtx.font = 'bold 42px sans-serif'
      sCtx.fillText('AV', 110, 180)

      const swatches = ['#F59E0B', '#38BDF8', '#10B981', '#F8FAFC']
      swatches.forEach((hex, idx) => {
        const lift = idx === Math.floor(localT * 2.2) % 4 ? -8 : 0
        sCtx.fillStyle = hex
        sCtx.fillRect(246 + idx * 62, 118 + lift, 48, 96)
      })
      sCtx.font = 'bold 14px monospace'
      sCtx.fillStyle = '#E4E4E7'
      sCtx.fillText('LOGO · TYPE · PALETTE', 246, 244)
      laptopGlowLight.color.setHex(0x10b981)
    }

    screenTexture.needsUpdate = true
  }

  // Interactive Pointer, Orbit & Stand-Up Greeting State
  let targetMouseX = 0
  let targetMouseY = 0
  let orbitRotY = -0.14
  let orbitRotX = 0.04
  let dragStartX = 0
  let dragStartY = 0
  let draggedDistance = 0
  let standAmount = 0
  let blinkTimer = 0

  function triggerGreeting() {
    isGreeting.value = !isGreeting.value
    if (greetTimer) clearTimeout(greetTimer)
    if (isGreeting.value) {
      greetTimer = setTimeout(() => {
        isGreeting.value = false
      }, 4800)
    }
  }

  const onPointerMoveWindow = (e: MouseEvent) => {
    const rect = container.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    targetMouseX = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)))
    targetMouseY = Math.max(-1, Math.min(1, (e.clientY - cy) / (window.innerHeight * 0.45)))

    if (isDragging.value) {
      const dx = e.clientX - dragStartX
      const dy = e.clientY - dragStartY
      draggedDistance += Math.abs(dx) + Math.abs(dy)
      orbitRotY += dx * 0.0085
      orbitRotX = Math.max(-0.25, Math.min(0.4, orbitRotX + dy * 0.005))
      dragStartX = e.clientX
      dragStartY = e.clientY
    }
  }

  const onPointerDownCanvas = (e: PointerEvent) => {
    isDragging.value = true
    draggedDistance = 0
    dragStartX = e.clientX
    dragStartY = e.clientY
  }

  const onPointerUpWindow = () => {
    if (isDragging.value && draggedDistance < 8) {
      triggerGreeting()
    }
    isDragging.value = false
  }

  const domEl = renderer.domElement
  domEl.addEventListener('pointerdown', onPointerDownCanvas)
  window.addEventListener('mousemove', onPointerMoveWindow)
  window.addEventListener('pointerup', onPointerUpWindow)

  const ro = new ResizeObserver((entries) => {
    const entry = entries[0]
    if (!entry) return
    const w = Math.max(240, entry.contentRect.width)
    const h = Math.max(240, entry.contentRect.height)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    renderer.setSize(w, h)
  })
  ro.observe(container)

  let animId = 0
  let lastScreenDraw = 0
  let lastFaceDraw = 0
  const startTime = performance.now()

  function animate() {
    animId = requestAnimationFrame(animate)
    const t = (performance.now() - startTime) / 1000

    if (!isDragging.value) {
      stageRoot.rotation.y += (orbitRotY - stageRoot.rotation.y) * 0.09
      stageRoot.rotation.x += (orbitRotX - stageRoot.rotation.x) * 0.09
    } else {
      stageRoot.rotation.y = orbitRotY
      stageRoot.rotation.x = orbitRotX
    }

    // Smoothly interpolate seated (0) <-> standing (1)
    const standTarget = isGreeting.value ? 1 : 0
    standAmount += (standTarget - standAmount) * 0.1

    // Extend standing legs & lift upper body seamlessly
    leftLegPivot.scale.y = 0.05 + standAmount * 0.95
    rightLegPivot.scale.y = 0.05 + standAmount * 0.95
    upperBodyGroup.position.y = standAmount * 0.35

    // Rotate feet subtly down/flat when standing vs seated
    leftFoot.position.z = 0.1 - standAmount * 0.05
    rightFoot.position.z = 0.1 - standAmount * 0.05

    // Subtle idle breathing
    torso.scale.y = 1 + Math.sin(t * 2.2) * 0.015
    headGroup.position.y = 1.24 + Math.sin(t * 2.2) * 0.018

    // Look toward pointer; when standing, look warmly toward user with joyful tilt
    const lookY = isGreeting.value ? targetMouseX * 0.25 : targetMouseX * 0.38
    const lookX = isGreeting.value ? targetMouseY * 0.15 - 0.06 : targetMouseY * 0.2
    headGroup.rotation.y += (lookY - headGroup.rotation.y) * 0.12
    headGroup.rotation.x += (lookX - headGroup.rotation.x) * 0.12
    headGroup.rotation.z = Math.sin(t * 1.4) * 0.025 + standAmount * Math.sin(t * 6) * 0.045

    // Left Arm: raises UP and OUT to wave when standing; rests nicely when typing
    leftArmRoot.rotation.z = standAmount * (-2.3 + Math.sin(t * 10.5) * 0.32)
    leftArmRoot.rotation.x = standAmount * -0.45

    // Right Arm: types when seated; drops cleanly down to side when standing
    rightArmRoot.rotation.x = (1 - standAmount) * Math.sin(t * 9) * 0.03 + standAmount * 0.22
    rightArmRoot.rotation.z = standAmount * 0.14

    blinkTimer += 0.016
    const blinkProg = blinkTimer % 4.4 > 4.26 ? 1 : 0

    if (t - lastFaceDraw > 0.045) {
      drawBotFace(targetMouseX, targetMouseY, blinkProg, standAmount)
      lastFaceDraw = t
    }

    if (t - lastScreenDraw > 0.08) {
      drawLaptopScreen(t)
      lastScreenDraw = t
    }

    renderer.render(scene, camera)
  }

  drawBotFace(0, 0, 0, 0)
  drawLaptopScreen(0)
  animate()
  webglReady.value = true

  cleanupFn = () => {
    cancelAnimationFrame(animId)
    ro.disconnect()
    domEl.removeEventListener('pointerdown', onPointerDownCanvas)
    window.removeEventListener('mousemove', onPointerMoveWindow)
    window.removeEventListener('pointerup', onPointerUpWindow)
    if (greetTimer) clearTimeout(greetTimer)
    faceTexture.dispose()
    screenTexture.dispose()
    renderer.dispose()
    if (domEl.parentNode === container) {
      container.removeChild(domEl)
    }
  }
})

onBeforeUnmount(() => {
  cleanupFn?.()
})
</script>

<template>
  <div class="relative w-full max-w-[440px] sm:max-w-[520px] xl:max-w-[600px] 2xl:max-w-[660px] mx-auto select-none">
    <div
      class="pointer-events-none absolute inset-6 rounded-full blur-3xl opacity-75"
      style="background: radial-gradient(circle, rgba(245, 158, 11, 0.14), transparent 70%)"
      aria-hidden="true"
    ></div>

    <!-- Floating Greeting Speech Bubble (Appears when Bot Stands & Waves) -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 translate-y-2 scale-95"
      enter-to-class="opacity-100 translate-y-0 scale-100"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0 scale-100"
      leave-to-class="opacity-0 translate-y-1 scale-95"
    >
      <div
        v-if="isGreeting"
        class="pointer-events-none absolute top-2 sm:top-4 right-2 sm:right-4 z-20 px-4 py-2.5 rounded-2xl rounded-bl-sm bg-[#121218]/95 border border-amber-500/45 shadow-[0_12px_30px_-8px_rgba(245,158,11,0.35)] backdrop-blur-md"
      >
        <p class="font-display text-xs sm:text-sm font-semibold text-alabaster whitespace-nowrap">
          Hi, what can I do for you?
        </p>
      </div>
    </Transition>

    <!-- Interactive 3D Canvas Container -->
    <div
      ref="mountRef"
      class="relative w-full h-[350px] sm:h-[430px] xl:h-[500px] 2xl:h-[550px] touch-none"
      :class="isDragging ? 'cursor-grabbing' : 'cursor-pointer'"
      role="button"
      tabindex="0"
      aria-label="Interactive 3D robot companion. Click to greet or drag to rotate."
      @keydown.enter.space.prevent="isGreeting = !isGreeting"
    >
      <Transition
        leave-active-class="transition-opacity duration-300 ease-out"
        leave-to-class="opacity-0"
      >
        <div
          v-if="!webglReady"
          class="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
        >
          <div class="relative w-32 h-32 sm:w-36 sm:h-36 flex items-center justify-center">
            <div class="absolute inset-0 rounded-full border border-amber-500/20 border-t-amber-400 animate-spin" style="animation-duration: 2.4s"></div>
            <div class="absolute inset-3 rounded-full border border-zinc-700/60 border-b-amber-500/70 animate-spin" style="animation-duration: 3.6s; animation-direction: reverse"></div>
            <div class="relative flex flex-col items-center animate-pulse">
              <span class="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_10px_#f59e0b]"></span>
              <span class="w-0.5 h-2.5 bg-zinc-500"></span>
              <div class="w-16 h-11 rounded-2xl bg-zinc-900/95 border border-amber-500/40 shadow-[0_0_24px_rgba(245,158,11,0.18)] flex items-center justify-center gap-3">
                <span class="w-2.5 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]"></span>
                <span class="w-2.5 h-3 rounded-full bg-amber-400 shadow-[0_0_8px_#f59e0b]"></span>
              </div>
            </div>
          </div>
          <span class="mt-4 font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-400">
            Booting 3D Companion<span class="text-amber-400 animate-pulse">...</span>
          </span>
        </div>
      </Transition>
    </div>
  </div>
</template>
