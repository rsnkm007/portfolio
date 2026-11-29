import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { FaGithub, FaLinkedin, FaTwitter, FaEnvelope, FaDownload, FaAdjust, FaPalette } from 'react-icons/fa'
import emailjs from '@emailjs/browser'
import './App.css'

const roles = ['Software Developer', 'Full Stack Developer', 'UI/UX Enthusiast', 'Problem Solver']
const nav = ['about', 'skills', 'experience', 'projects', 'education', 'contact']

const skills = {
  Languages: ['JavaScript', 'Python', 'Java', 'PL/SQL', 'C++', 'C'],
  Frontend: ['React', 'Tailwind CSS', 'HTML/CSS', 'UI/UX Design'],
  Backend: ['Node.js', 'Spring Boot', 'MySQL', 'MongoDB', 'SQLite', 'REST APIs'],
  'Tools & Platforms': ['Git', 'GitHub', 'PostgreSQL', 'Cursor', 'Claude'],
  'Core Skills': ['Software Development', 'Data Structures & Algorithms', 'Problem Solving', 'Software Testing', 'Software Engineering'],
}

const jobs = [
  { logo: 'WI', period: 'July 2026 – Present', role: 'MERN Stack Web Developer Intern', company: 'Wisdom Tech IT Service · Internship', link: 'https://bigb-frontend.vercel.app/', big: 'NOW', unit: 'Ongoing',
    desc: 'Developed scalable MERN stack applications using MongoDB, Express.js, React.js, and Node.js. Built reusable React components and RESTful APIs, collaborated through Git, and improved performance and responsive UI.',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'UI/UX Design'] },
  { logo: 'ZD', period: 'Jun 2026 – Aug 2026', role: 'Java Full Stack Intern', company: 'Zidio Development · Internship', big: 3, unit: 'Months',
    desc: 'Built KEYSTONE, a field service management platform for work-order tracking, technician dispatch and SLA monitoring, using Java 21, Spring Boot 3, JWT/RBAC security and a React front end on a layered architecture.',
    tags: ['Java', 'Spring Boot', 'Spring Security', 'React.js', 'PostgreSQL', 'REST APIs'],
    links: [
      ['Zidio Internship Certificate', 'https://drive.google.com/file/d/1aSgUZHomMTz77NatLRVtGwPSGMTbVdh6/view?usp=drive_link'],
      ['Zidio Training Certificate', 'https://drive.google.com/file/d/1q0iRTzmzrr0dgNqXHvs_VwYsIrsLM-fJ/view?usp=drive_link'],
      ['Zidio Experience Certificate', 'https://drive.google.com/file/d/1ayFHlQnGm2reLaBDG4QruW8CWVtke8FK/view?usp=drive_link'],
      ['Zidio Letter of Recommendation', 'https://drive.google.com/file/d/12q9kHjTUz9ZgEh0M_S_0RB2kW9tQdO72/view?usp=drive_link'],
    ] },
  { logo: 'TB', period: 'Mar 2024 – May 2024', role: 'Full Stack Web Developer Intern', company: 'TekkyBench · Internship', big: 3, unit: 'Months',
    desc: 'Built a Fashion E-commerce web application with user authentication, product catalog, shopping cart, order tracking, and an admin dashboard.',
    tags: ['React.js', 'Node.js', 'JavaScript', 'HTML/CSS', 'MySQL'],
    links: [['Certification', 'https://drive.google.com/file/d/1E6Qc3uhSIXRm_SQ-qI4DxLxJUlbRlTBi/view?usp=drive_link']] },
]

const projects = [
  { icon: '🌿', title: 'Plant Website', genre: 'Lifestyle', link: 'https://rsnkm007.github.io/plant/', desc: 'A responsive, plant-themed website with a calm interface, smooth animations and interactive components.', tags: ['React.js', 'JavaScript', 'HTML/CSS'] },
  { icon: '🛒', title: 'E-Commerce Platform', genre: 'Shopping', desc: 'Fashion store with product browsing, cart, secure checkout, authentication, order tracking and an admin dashboard.', tags: ['React.js', 'Node.js', 'UI/UX Design'] },
  { icon: '🩺', title: 'Doctor Appointment System', genre: 'Medical', desc: 'Appointment booking with authentication, scheduling and admin controls, built on React, Node.js and MySQL.', tags: ['React.js', 'Node.js', 'MySQL'] },
  { icon: '🏫', title: 'Student Review Management', genre: 'Education', desc: 'Submit and manage teacher reviews with full CRUD operations and form validation.', tags: ['Python', 'Flask', 'SQLite'] },
  { icon: '🩸', title: 'Blood Bank Management', genre: 'Health', desc: 'Manages blood inventory, donor tracking and recipient coordination with roles and reporting.', tags: ['PHP', 'HTML/CSS', 'MySQL'] },
]

const edu = [
  ['2024 – 2026', 'MCA (Master of Computer Applications)', 'Amrita Vishwa Vidyapeetham, Mysuru', 'CGPA 8.17 / 10'],
  ['2021 – 2024', 'BCA (Bachelor of Computer Applications)', 'JSS Science & Technology University, Mysuru', 'CGPA 8.43 / 10'],
  ['2018 – 2020', 'PUC', 'SVEI Composite PU College', '54.55%'],
  ['2017 – 2018', 'SSLC', "St. Joseph's High School, Mysuru", '65.28%'],
]
const certs = [['🎓', 'Software Engineering', 'Infosys Springboard', '2025'], ['☕', 'Java Badge', 'Oracle', '2026']]
const stats = [['Years Exp.', 0, ''], ['Projects', 5, '+'], ['Freelancing', 2, '+'], ['Technologies', 12, '+'], ['Certifications', 2, '']]

// ---------- Smooth colour change between palettes ----------
// Every palette colour lives in a CSS variable (--b0..--b9 = the ten bands, --w* / --d* = light and dark text tints).
// Registering them as real <color> properties lets the browser animate them, so the whole page glides from blue to
// coral (and back) instead of jumping. Browsers without support simply switch instantly.
const COLOR_VARS = [
  ...Array.from({ length: 10 }, (_, i) => `--b${i}`),
  ...Array.from({ length: 8 }, (_, i) => `--w${i}`),
  '--d2', '--d3', '--d4', '--d5',
]
if (typeof window !== 'undefined' && window.CSS?.registerProperty) {
  COLOR_VARS.forEach((name) => {
    try { window.CSS.registerProperty({ name, syntax: '<color>', inherits: true, initialValue: '#000000' }) } catch {}
  })
}
const PALETTE_MS = 1600

// CSS variables that are "pinned" on each section while its curtain falls, so the old look stays visible
// underneath the cloth until the cloth has covered it (see sectionCurtain()).
const PIN_VARS = [
  ...COLOR_VARS,
  '--sky', '--pmuted', '--fbg', '--fink', '--fmu',
  ...Array.from({ length: 6 }, (_, i) => `--r${i + 1}`),
  ...Array.from({ length: 5 }, (_, i) => `--pc${i}`),
  '--sbg', '--sink', '--smu', '--sacc', '--p1', '--p2', '--p3',
]

// The ten hero tiles are painted from these tables (same hex values as the CSS palettes) so they can keep their OLD
// colour until the curtain of the NEW colour has fallen over them.
const PALS = {
  blue: ['#0a1929', '#0f1f3d', '#172c4b', '#293a5c', '#3e5879', '#51708f', '#6f8db0', '#7a9bbd', '#9ec0d9', '#adc8da'],
  coral: ['#2a0e05', '#4a1c0c', '#6e2b14', '#94391b', '#bf4e26', '#ff7f50', '#ff9a76', '#ffab8c', '#ffc6b3', '#ffe0d6'],
}
const BG_LIGHT = { blue: '#eef3f8', coral: '#fff4ee' }   // page background of the light theme
const hexToRgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16))

// ONE piece of cloth that hangs over a whole section (behind its content, like the hero curtain). It is released at the LEFT corner and the release sweeps to the
// right; it falls under gravity (same physics as the hero curtain) but the bottom is a soft, hard stop: NO bounce.
// onSettle: cloth has come to rest (swap the section's colours now, it is fully covered).
// onDone:   canvas has faded out and been removed. Returns a cancel function.
function hangCloth(el, rgb, lead, onSettle, onDone) {
  const W = el.clientWidth, H = el.clientHeight
  const small = window.innerWidth <= 900
  const dpr = small ? 1 : Math.min(window.devicePixelRatio || 1, 1.5)
  const cv = document.createElement('canvas')
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr)
  Object.assign(cv.style, { position: 'absolute', left: '0', top: '0', width: '100%', height: '100%', zIndex: '-1', pointerEvents: 'none' })
  el.appendChild(cv)   // z-index -1 inside an isolated block: above the block's background, BEHIND its content
  const ctx = cv.getContext('2d')

  const M = small ? 24 : 40                         // hem points across the whole section
  const sc = Math.max(0.5, H / 900)
  const TS = 0.8, STEP = 1 / 240
  const G = 5200 * sc, DRAG = 7.7e-4 / sc
  const KC = 350, KD = 6, AIR = 0.5                 // neighbour spring (softer: the cloth is wide), damping, air friction
  const WIND = 1100 * sc
  const LMAX = H + 16                               // the cloth stops here (a hair below the section)
  const y = new Float32Array(M), v = new Float32Array(M), acc = new Float32Array(M)
  // released from the left corner, the release sweeps to the right
  const delay = Float32Array.from({ length: M }, (_, k) => lead + 80 + (k / (M - 1)) * 650)

  const step = (dt, tms) => {
    const wind = WIND * Math.exp(-tms / 1500)
    for (let k = 0; k < M; k++) {
      if (tms < delay[k]) { acc[k] = 0; continue }
      const u = k / (M - 1), l = k > 0 ? k - 1 : k, r = k < M - 1 ? k + 1 : k
      let f = G * (1 + 0.04 * Math.sin(k * 0.9))
      f += KC * (y[l] + y[r] - 2 * y[k])
      f += KD * (v[l] + v[r] - 2 * v[k])
      f -= DRAG * v[k] * Math.abs(v[k]) * (0.8 + 0.4 * Math.sin(Math.PI * u))
      f -= AIR * v[k]
      f += wind * (Math.sin(u * Math.PI * 3.2 - tms * 0.006) * 0.7 + Math.sin(u * Math.PI * 6.2 + tms * 0.01) * 0.3)
      if (y[k] > LMAX - 80 * sc) f -= 18 * v[k]      // soft landing
      acc[k] = f
    }
    for (let k = 0; k < M; k++) {
      if (tms < delay[k]) continue
      v[k] += acc[k] * dt
      y[k] += v[k] * dt
      if (y[k] < 0) { y[k] = 0; if (v[k] < 0) v[k] = 0 }
      if (y[k] >= LMAX) { y[k] = LMAX; if (v[k] > 0) v[k] = 0 }   // hard stop: no bounce
    }
  }

  const tex = document.createElement('canvas')
  tex.width = 128; tex.height = 8
  const tc = tex.getContext('2d')
  for (let x = 0; x < 128; x++) {
    const a = Math.random() * 0.1
    tc.fillStyle = Math.random() < 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a * 0.7})`
    tc.fillRect(x, 0, 1, 8)
  }
  const pile = ctx.createPattern(tex, 'repeat')

  const FOLDS = Math.max(8, W / 110)
  const theta = (x, ph) => (x / W) * Math.PI * 2 * FOLDS + ph * 0.5
  const fold = (x, ph) => { const t = theta(x, ph); return (Math.sin(t) + 0.4 * Math.sin(2.37 * t + 1.3) + 0.2 * Math.sin(5.1 * t + 0.4)) / 1.6 }
  const slope = (x, ph) => { const t = theta(x, ph); return Math.max(-1, Math.min(1, (Math.cos(t) + 0.95 * Math.cos(2.37 * t + 1.3) + 1.02 * Math.cos(5.1 * t + 0.4)) / 2.4)) }

  const x0 = -2, x1 = W + 2
  const yd = new Float32Array(M)
  const hemPath = (off) => {
    ctx.beginPath()
    ctx.moveTo(x0, yd[0] - off)
    for (let j = 0; j < M; j++) ctx.lineTo(x0 + ((j + 0.5) / M) * (x1 - x0), yd[j] - off)
    ctx.lineTo(x1, yd[M - 1] - off)
  }

  const draw = (en, fade, ph) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)
    let maxY = 0
    for (let j = 0; j < M; j++) maxY = Math.max(maxY, y[j])
    if (maxY < 1) return                              // not released yet
    const amp = (0.35 + 0.65 * en) * fade
    const wob = 13 * sc * (0.3 + 0.7 * en) * fade

    const gv = ctx.createLinearGradient(0, 0, 0, H)
    const ns = Math.ceil(H / 24), top = Math.min(H * 0.3, 220)
    for (let s = 0; s <= ns; s++) {
      const yy = (s / ns) * H
      const rip = Math.sin((yy * 0.016) / sc - ph * 2.2) * 0.05 * en * fade
      const dark = Math.max(0, 1 - yy / top) * 0.24 * fade + Math.max(0, -rip)
      const lite = Math.max(0, rip)
      gv.addColorStop(s / ns, lite > dark ? `rgba(255,255,255,${(lite - dark).toFixed(3)})` : `rgba(0,0,0,${(dark - lite).toFixed(3)})`)
    }

    let maxD = 0
    for (let j = 0; j < M; j++) {
      const xc = x0 + ((j + 0.5) / M) * (x1 - x0)
      yd[j] = y[j] + wob * fold(xc, ph) * Math.min(1, y[j] / 40)
      maxD = Math.max(maxD, yd[j])
    }
    const path = new Path2D()
    path.moveTo(x0, -30); path.lineTo(x1, -30)
    path.lineTo(x1, yd[M - 1])
    for (let j = M - 1; j >= 0; j--) path.lineTo(x0 + ((j + 0.5) / M) * (x1 - x0), yd[j])
    path.lineTo(x0, yd[0])
    path.closePath()

    ctx.save()
    ctx.shadowColor = `rgba(0,0,0,${(0.5 * Math.min(1, en * 1.6) * fade).toFixed(3)})`
    ctx.shadowBlur = small ? 0 : 20 * dpr
    ctx.shadowOffsetY = 10 * dpr
    ctx.fillStyle = `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`
    ctx.fill(path)
    ctx.restore()

    ctx.save()
    ctx.clip(path)
    const gp = ctx.createLinearGradient(x0, 0, x1, 0)
    const ng = Math.max(4, Math.round((x1 - x0) / 6))
    for (let s = 0; s <= ng; s++) {
      const u = s / ng, x = x0 + u * (x1 - x0)
      const sh = (0.6 * slope(x, ph) - 0.25 * fold(x, ph)) * amp
      gp.addColorStop(u, sh > 0 ? `rgba(255,255,255,${(sh * 0.22).toFixed(3)})` : `rgba(0,0,0,${(-sh * 0.5).toFixed(3)})`)
    }
    ctx.fillStyle = gp; ctx.fillRect(x0, -30, x1 - x0, maxD + 60)
    ctx.fillStyle = gv; ctx.fillRect(x0, -30, x1 - x0, maxD + 60)
    ctx.globalAlpha = 0.9 * fade
    ctx.fillStyle = pile; ctx.fillRect(x0, -30, x1 - x0, maxD + 60)
    ctx.globalAlpha = 1
    ctx.restore()

    ctx.lineCap = 'butt'
    hemPath(7);  ctx.lineWidth = 14;  ctx.strokeStyle = `rgba(0,0,0,${(0.26 * fade).toFixed(3)})`;      ctx.stroke()
    hemPath(11); ctx.lineWidth = 2.5; ctx.strokeStyle = `rgba(255,255,255,${(0.3 * fade).toFixed(3)})`; ctx.stroke()
    hemPath(0);  ctx.lineWidth = 1.5; ctx.strokeStyle = `rgba(0,0,0,${(0.35 * fade).toFixed(3)})`;      ctx.stroke()
  }

  let raf = 0, tm = 0, last = performance.now(), accT = 0, simT = 0, e = 0, phase = 0, settleAt = 0
  const finish = () => {                              // folds are gone: fade the flat cloth out over the new look
    cv.style.transition = 'opacity .5s ease'
    cv.style.opacity = '0'
    tm = setTimeout(() => { cv.remove(); onDone?.() }, 520)
  }
  const frame = (now) => {
    const dtSim = (Math.min(now - last, 50) / 1000) * TS
    last = now
    accT += dtSim
    while (accT >= STEP) { accT -= STEP; simT += STEP * 1000; step(STEP, simT) }
    let sv = 0, n = 0, minY = Infinity
    for (let k = 0; k < M; k++) { minY = Math.min(minY, y[k]); if (simT >= delay[k]) { sv += Math.abs(v[k]); n++ } }
    const avgV = n ? sv / n : 0
    e = Math.max(e * Math.exp(-dtSim / 0.4), Math.min(1, avgV / (1500 * sc)))
    phase += dtSim * 4 * e
    if (!settleAt && ((simT > lead + 1900 && minY > H - 40 && avgV < 60 * sc) || simT > lead + 7000)) { settleAt = now; onSettle?.() }
    let fade = 1
    if (settleAt) {
      const p = Math.min((now - settleAt) / 700, 1)
      fade = 1 - p * p * (3 - 2 * p)
      if (p >= 1) { finish(); return }
    }
    draw(e, fade, phase)
    raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)
  return () => { cancelAnimationFrame(raf); clearTimeout(tm); cv.remove() }
}

function Counter({ to, suffix = '', pad = 0 }) {
  const [n, setN] = useState(0)
  const ref = useRef(null)
  useEffect(() => {
    let raf = 0, shown = false
    const run = () => {
      const start = performance.now(), dur = 1500
      const step = (t) => {
        const p = Math.min((t - start) / dur, 1)
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
        if (p < 1) raf = requestAnimationFrame(step)
      }
      raf = requestAnimationFrame(step)
    }
    const o = new IntersectionObserver(([e]) => {
      if (e.intersectionRatio >= 0.4 && !shown) { shown = true; run() }
      else if (e.intersectionRatio === 0 && shown) { shown = false; cancelAnimationFrame(raf); setN(0) }
    }, { threshold: [0, 0.4] })
    o.observe(ref.current)
    return () => { cancelAnimationFrame(raf); o.disconnect() }
  }, [to])
  return <span ref={ref}>{String(n).padStart(pad, '0')}{suffix}</span>
}

// Section with a vertical rail (number + rotated label) beside horizontal content.
// The class "s01".."s06" gives each section its own step of the colour ramp (see App.css).
function Sec({ id, n, eyebrow, title, light, children }) {
  return (
    <section id={id} className={`sec s${n} ${light ? 'light' : ''}`}>
      <div className="wrap sec-grid">
        <div className="rail rv"><b>{n}</b><span>{eyebrow}</span><i /></div>
        <div className="body">
          <h2 className="rv">{title}</h2>
          {children}
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const typed = useRef(null)
  const bar = useRef(null)
  const form = useRef(null)
  const palTimer = useRef(0)
  const swapTimer = useRef(0)     // timers for the phone colour change
  const heroRef = useRef(null)
  const cvRef = useRef(null)
  const curtain = useRef(false)   // true while the curtain is falling (buttons wait)
  const raf = useRef(0)
  const vtBusy = useRef(false)    // true while the phone colour change is running (buttons wait)
  const secBusy = useRef(false)   // true while the section curtains are falling (buttons wait)
  const secStop = useRef([])      // cancel functions of the section curtains
  const restoring = useRef(true)  // true while the saved scroll position is being restored after a reload
  const [active, setActive] = useState('home')
  const [top, setTop] = useState(false)
  const [sending, setSending] = useState(false)

  // theme: 'dark' | 'light'. The attribute is set right here (before first paint) so a saved
  // light theme never plays the hero flip on page load.
  const [theme, setTheme] = useState(() => {
    let t = 'dark'
    try { t = localStorage.getItem('theme') === 'light' ? 'light' : 'dark' } catch {}
    document.documentElement.setAttribute('data-theme', t)
    return t
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  // palette: 'blue' | 'coral'. Works together with the theme, so dark/light applies to both palettes.
  const [palette, setPalette] = useState(() => {
    let p = 'blue'
    try { p = localStorage.getItem('palette') === 'coral' ? 'coral' : 'blue' } catch {}
    document.documentElement.setAttribute('data-palette', p)
    return p
  })
  useEffect(() => {
    document.documentElement.setAttribute('data-palette', palette)
    try { localStorage.setItem('palette', palette) } catch {}
  }, [palette])
  // colours the hero tiles are showing right now (changes only after the curtain has covered them)
  const [heroPal, setHeroPal] = useState(palette)
  useEffect(() => () => { clearTimeout(palTimer.current); clearTimeout(swapTimer.current); cancelAnimationFrame(raf.current); secStop.current.forEach((f) => f()) }, [])

  // THEATRE CURTAIN: each of the ten hero tiles gets its own piece of cloth in the NEW colour. The cloths are released
  // one after another from the top and fall under gravity. Each cloth is a row of hem points (a mini physics
  // simulation: gravity, air drag so the middle billows, springs between neighbours so ripples travel along the hem,
  // wind for sway, and a stretch limit at the bottom that gives the elastic bounce). Folds (pleats) and a weighted hem
  // are shaded on top, then the folds fade out, the tile colour is swapped underneath and the canvas disappears.
  // onSettle (optional) is called when the cloth has come to rest and starts to fade (used on phones).
  const dropCurtain = (next, onSettle) => {
    const hero = heroRef.current, cv = cvRef.current
    const ctx = cv && cv.getContext('2d')
    if (!hero || !ctx) { setHeroPal(next); onSettle?.(); return }
    curtain.current = true
    const W = hero.clientWidth, H = hero.clientHeight
    const small = window.innerWidth <= 900          // phones: lighter drawing so it stays smooth
    const dpr = small ? 1 : Math.min(window.devicePixelRatio || 1, 2)
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr)
    cv.style.display = 'block'

    const light = document.documentElement.getAttribute('data-theme') === 'light'
    const bg = hexToRgb(light ? BG_LIGHT[next] : PALS[next][0])
    const tiles = hero.querySelectorAll('.bd')
    // colour of each cloth = the new colour of the shade that tile shows (tiles are mirrored in the light theme).
    // A tile that is faded by the CSS (dark theme on phones) gets a cloth faded by the same amount;
    // tiles at full opacity (all of them in the light theme) get a full-colour cloth.
    const base = Array.from({ length: 10 }, (_, i) => {
      const c = hexToRgb(PALS[next][light ? 9 - i : i])
      const op = tiles[i] ? parseFloat(getComputedStyle(tiles[i]).opacity) : 1
      const m = Math.min(1, Math.max(0, 1 - (Number.isNaN(op) ? 1 : op)))
      return c.map((x, n) => Math.round(x * (1 - m) + bg[n] * m))
    })

    const T = 10, M = small ? 10 : 16, N = T * M, tw = W / T      // 10 tiles, 16 hem points per tile (10 on phones)
    const sc = Math.max(0.5, H / 900)                // scale the physics with the hero height
    const TS = 0.8, STEP = 1 / 240                   // slow motion, fixed physics step
    const G = 5200 * sc                              // gravity
    const DRAG = 7.7e-4 / sc                         // air drag (limits the speed, billows the middle)
    const KC = 900, KD = 6, AIR = 0.5                // neighbour spring, neighbour damping, air friction
    const WIND = 1100 * sc                           // sway while falling
    const KS = 2200, CT = 22                         // stretch limit at the bottom: spring + damping (the bounce)
    const LMAX = H + 4                               // length of the cloth, a hair longer than the hero

    const y = new Float32Array(N), v = new Float32Array(N), acc = new Float32Array(N)
    // released tile by tile, left to right (a little tilt inside each tile so it unfurls instead of dropping flat)
    const delay = Float32Array.from({ length: N }, (_, k) => 80 + Math.floor(k / M) * 130 + ((k % M) / (M - 1)) * 70)

    const tk = Array.from({ length: T }, (_, i) => 1 + 0.06 * Math.sin(i * 7.3 + 1))   // each cloth weighs a touch differently

    const step = (dt, tms) => {
      const wind = WIND * Math.exp(-tms / 1500)
      for (let k = 0; k < N; k++) {
        if (tms < delay[k]) { acc[k] = 0; continue }
        const i = (k / M) | 0, j = k % M, u = j / (M - 1)
        const l = j > 0 ? k - 1 : k, r = j < M - 1 ? k + 1 : k   // neighbours inside the same tile only
        let f = G * tk[i] * (1 + 0.04 * Math.sin(k * 0.9))
        f += KC * (y[l] + y[r] - 2 * y[k])
        f += KD * (v[l] + v[r] - 2 * v[k])
        f -= DRAG * v[k] * Math.abs(v[k]) * (0.8 + 0.4 * Math.sin(Math.PI * u))
        f -= AIR * v[k]
        f += wind * (Math.sin(u * Math.PI * 1.6 - tms * 0.006 + i * 1.3) * 0.7 + Math.sin(u * Math.PI * 3.1 + tms * 0.01 + i) * 0.3)
        if (y[k] > LMAX) f += -KS * (y[k] - LMAX) - CT * v[k]
        acc[k] = f
      }
      for (let k = 0; k < N; k++) {
        if (tms < delay[k]) continue
        v[k] += acc[k] * dt
        y[k] += v[k] * dt
        if (y[k] < 0) { y[k] = 0; if (v[k] < 0) v[k] = 0 }
      }
    }

    // fine vertical thread texture (velvet pile), made once
    const tex = document.createElement('canvas')
    tex.width = 128; tex.height = 8
    const tc = tex.getContext('2d')
    for (let x = 0; x < 128; x++) {
      const a = Math.random() * 0.1
      tc.fillStyle = Math.random() < 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a * 0.7})`
      tc.fillRect(x, 0, 1, 8)
    }
    const pile = ctx.createPattern(tex, 'repeat')

    // pleats: one soft fold roughly every 110px, shared by all tiles so the cloth reads as one curtain
    const FOLDS = Math.max(8, W / 110)
    const theta = (x, ph) => (x / W) * Math.PI * 2 * FOLDS + ph * 0.5
    const fold = (x, ph) => {
      const t = theta(x, ph)
      return (Math.sin(t) + 0.4 * Math.sin(2.37 * t + 1.3) + 0.2 * Math.sin(5.1 * t + 0.4)) / 1.6
    }
    const slope = (x, ph) => {
      const t = theta(x, ph)
      return Math.max(-1, Math.min(1, (Math.cos(t) + 0.95 * Math.cos(2.37 * t + 1.3) + 1.02 * Math.cos(5.1 * t + 0.4)) / 2.4))
    }

    const yd = new Float32Array(M)                     // hem of the tile being drawn (hem points + fold scallops)
    const hemPath = (x0, x1, off) => {
      ctx.beginPath()
      ctx.moveTo(x0, yd[0] - off)
      for (let j = 0; j < M; j++) ctx.lineTo(x0 + ((j + 0.5) / M) * (x1 - x0), yd[j] - off)
      ctx.lineTo(x1, yd[M - 1] - off)
    }

    const draw = (en, fade, ph) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)
      const amp = (0.35 + 0.65 * en) * fade            // how deep the folds look
      const wob = 13 * sc * (0.3 + 0.7 * en) * fade    // how much the hem scallops with the folds

      // light from top to bottom (shared by all tiles): shadow under the rod + a ripple that travels down the fabric
      const gv = ctx.createLinearGradient(0, 0, 0, H)
      const ns = Math.ceil(H / 24)
      for (let s = 0; s <= ns; s++) {
        const yy = (s / ns) * H
        const rip = Math.sin((yy * 0.016) / sc - ph * 2.2) * 0.05 * en * fade
        const dark = Math.max(0, 1 - yy / (H * 0.3)) * 0.24 * fade + Math.max(0, -rip)
        const lite = Math.max(0, rip)
        gv.addColorStop(s / ns, lite > dark ? `rgba(255,255,255,${(lite - dark).toFixed(3)})` : `rgba(0,0,0,${(dark - lite).toFixed(3)})`)
      }

      for (let i = 0; i < T; i++) {
        const x0 = i * tw - 1.5, x1 = (i + 1) * tw + 1.5
        let maxY = 0
        for (let j = 0; j < M; j++) maxY = Math.max(maxY, y[i * M + j])
        if (maxY < 1) continue                        // this cloth has not been released yet
        let maxD = 0
        for (let j = 0; j < M; j++) {
          const k = i * M + j, xc = x0 + ((j + 0.5) / M) * (x1 - x0)
          yd[j] = y[k] + wob * fold(xc, ph) * Math.min(1, y[k] / 40)
          maxD = Math.max(maxD, yd[j])
        }
        const path = new Path2D()
        path.moveTo(x0, -30); path.lineTo(x1, -30)
        path.lineTo(x1, yd[M - 1])
        for (let j = M - 1; j >= 0; j--) path.lineTo(x0 + ((j + 0.5) / M) * (x1 - x0), yd[j])
        path.lineTo(x0, yd[0])
        path.closePath()

        // body of the cloth, casting a soft shadow onto what is behind it
        const [r, g, b] = base[i]
        ctx.save()
        ctx.shadowColor = `rgba(0,0,0,${(0.5 * Math.min(1, en * 1.6) * fade).toFixed(3)})`
        ctx.shadowBlur = 26 * dpr
        ctx.shadowOffsetY = 10 * dpr
        ctx.fillStyle = `rgb(${r},${g},${b})`
        ctx.fill(path)
        ctx.restore()

        ctx.save()
        ctx.clip(path)
        // pleats: shade every few pixels from the slope of the fold (lit side bright, shadow side dark, valleys darker)
        const gp = ctx.createLinearGradient(x0, 0, x1, 0)
        const ng = Math.max(4, Math.round((x1 - x0) / 6))
        for (let s = 0; s <= ng; s++) {
          const u = s / ng, x = x0 + u * (x1 - x0)
          const sh = (0.6 * slope(x, ph) - 0.25 * fold(x, ph)) * amp
          gp.addColorStop(u, sh > 0 ? `rgba(255,255,255,${(sh * 0.22).toFixed(3)})` : `rgba(0,0,0,${(-sh * 0.5).toFixed(3)})`)
        }
        ctx.fillStyle = gp
        ctx.fillRect(x0, -30, x1 - x0, maxD + 60)
        ctx.fillStyle = gv
        ctx.fillRect(x0, -30, x1 - x0, maxD + 60)
        ctx.globalAlpha = 0.9 * fade                  // velvet pile
        ctx.fillStyle = pile
        ctx.fillRect(x0, -30, x1 - x0, maxD + 60)
        ctx.globalAlpha = 1
        ctx.restore()

        // weighted hem: a rolled edge with a thin highlight and a dark bottom line
        ctx.lineCap = 'butt'
        hemPath(x0, x1, 7);  ctx.lineWidth = 14;  ctx.strokeStyle = `rgba(0,0,0,${(0.26 * fade).toFixed(3)})`;       ctx.stroke()
        hemPath(x0, x1, 11); ctx.lineWidth = 2.5; ctx.strokeStyle = `rgba(255,255,255,${(0.3 * fade).toFixed(3)})`;  ctx.stroke()
        hemPath(x0, x1, 0);  ctx.lineWidth = 1.5; ctx.strokeStyle = `rgba(0,0,0,${(0.35 * fade).toFixed(3)})`;       ctx.stroke()
      }
    }

    const finish = () => {
      flushSync(() => setHeroPal(next))               // tiles underneath take the new colour (the cloth is the same colour)
      cv.style.display = 'none'
      curtain.current = false
    }

    let last = performance.now(), accT = 0, simT = 0, e = 0, phase = 0, settleAt = 0
    const frame = (now) => {
      const dtSim = (Math.min(now - last, 50) / 1000) * TS
      last = now
      accT += dtSim
      while (accT >= STEP) { accT -= STEP; simT += STEP * 1000; step(STEP, simT) }

      // how much the cloth is still moving: drives the folds and tells us when it has come to rest
      let sv = 0, n = 0, minY = Infinity
      for (let k = 0; k < N; k++) {
        minY = Math.min(minY, y[k])
        if (simT >= delay[k]) { sv += Math.abs(v[k]); n++ }
      }
      const avgV = n ? sv / n : 0
      e = Math.max(e * Math.exp(-dtSim / 0.4), Math.min(1, avgV / (1500 * sc)))
      phase += dtSim * 4 * e                           // folds only drift while the cloth is moving

      if (!settleAt && ((simT > 1900 && minY > H - 40 && avgV < 60 * sc) || simT > 7000)) { settleAt = now; onSettle?.() }
      let fade = 1
      if (settleAt) {                                  // at rest: folds and shadows fade, so the swap is invisible
        const p = Math.min((now - settleAt) / 700, 1)
        fade = 1 - p * p * (3 - 2 * p)
        if (p >= 1) { finish(); return }
      }
      draw(e, fade, phase)
      raf.current = requestAnimationFrame(frame)
    }
    raf.current = requestAnimationFrame(frame)
  }

  // SECTION CURTAIN: when the palette or theme changes, every block below the hero that is on screen gets its own cloth
  // in its NEW colour. Each block is ONE tile: the cloth is released at its left corner and falls (no bounce). The old look
  // is pinned on the block until the cloth covers it, then the new colours are swapped in underneath and the cloth fades.
  // change = function that applies the palette/theme; pal/th = the palette/theme that will be active afterwards.
  const sectionCurtain = (change, pal, th) => {
    const vh = window.innerHeight
    const ramp = th === 'light' ? [9, 8, 6, 4, 2, 0] : [0, 2, 4, 6, 8, 9]   // band used by each section (same as the CSS ramp)
    const defs = [['.marquee', 2], ['.s01', ramp[0]], ['.s02', ramp[1]], ['.s03', ramp[2]], ['.s04', ramp[3]], ['.s05', ramp[4]], ['.s06', ramp[5]], ['footer', th === 'light' ? 0 : 9]]
    const seen = defs
      .map(([sel, ci]) => { const el = document.querySelector(sel); return el && { el, ci, r: el.getBoundingClientRect() } })
      .filter((x) => x && x.r.bottom > 0 && x.r.top < vh)
      .sort((a, b) => a.r.top - b.r.top)
    if (!seen.length) { change(); return }

    // pin the OLD colours on each block so they do not change when the root palette/theme changes
    seen.forEach(({ el }) => {
      const cs = getComputedStyle(el)
      PIN_VARS.forEach((n) => { const val = cs.getPropertyValue(n); if (val) el.style.setProperty(n, val) })
    })
    secBusy.current = true
    change()

    let left = seen.length
    secStop.current = []
    seen.forEach(({ el, ci }, i) => {
      const setPos = getComputedStyle(el).position === 'static'
      if (setPos) el.style.position = 'relative'
      el.style.isolation = 'isolate'                    // own stacking context, so the cloth (z-index -1) stays behind the content
      const stop = hangCloth(
        el, hexToRgb(PALS[pal][ci]), i * 120,           // blocks start one after another, top to bottom
        () => {                                          // cloth at rest: swap to the new colours underneath it
          el.style.transition = 'none'
          PIN_VARS.forEach((n) => el.style.removeProperty(n))
        },
        () => {
          el.style.removeProperty('transition')
          if (setPos) el.style.removeProperty('position')
          el.style.removeProperty('isolation')
          if (--left === 0) secBusy.current = false
        },
      )
      secStop.current.push(stop)
    })
  }

  // PHONES: on a phone the hero text fades out, the colours change (tiles flip / curtain falls / sections glide)
  // and the text fades back in once the hero has settled, so the text never shows the new colour on top of the old tiles.
  const isPhone = () => window.matchMedia?.('(max-width: 900px)').matches
  const reducedMotion = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const showHero = () => {
    document.documentElement.classList.remove('hero-swap')
    clearTimeout(swapTimer.current)
    swapTimer.current = setTimeout(() => { vtBusy.current = false }, 350)
  }
  const phoneSwap = (change) => {
    vtBusy.current = true
    document.documentElement.classList.add('hero-swap')
    clearTimeout(swapTimer.current)
    swapTimer.current = setTimeout(change, 300)
  }

  // palette change without the section curtain: colours glide, and the curtain falls over the hero
  const glidePalette = (next, onSettle) => {
    const root = document.documentElement
    root.style.transition = COLOR_VARS.map((v) => `${v} ${PALETTE_MS}ms cubic-bezier(.4,0,.2,1)`).join(',')
    root.classList.add('pal-anim')
    clearTimeout(palTimer.current)
    palTimer.current = setTimeout(() => root.classList.remove('pal-anim'), PALETTE_MS + 150)
    setPalette(next)
    if (reducedMotion()) { setHeroPal(next); onSettle?.() }
    else dropCurtain(next, onSettle)
  }

  const switchTheme = () => {
    if (curtain.current || vtBusy.current || secBusy.current) return
    const next = theme === 'dark' ? 'light' : 'dark'
    if (isPhone() && !reducedMotion()) {
      phoneSwap(() => {
        sectionCurtain(() => { document.documentElement.setAttribute('data-theme', next); setTheme(next) }, palette, next)
        swapTimer.current = setTimeout(showHero, 1500)   // tiles have finished flipping
      })
      return
    }
    if (reducedMotion()) { setTheme(next); return }
    const apply = () => { document.documentElement.setAttribute('data-theme', next); flushSync(() => setTheme(next)) }
    sectionCurtain(apply, palette, next)
  }

  const switchPalette = () => {
    if (curtain.current || vtBusy.current || secBusy.current) return
    const next = palette === 'blue' ? 'coral' : 'blue'
    const root = document.documentElement
    if (isPhone() && !reducedMotion()) { phoneSwap(() => sectionCurtain(() => glidePalette(next, showHero), next, theme)); return }
    if (reducedMotion()) { glidePalette(next); return }
    root.style.transition = ''
    // the sections get their falling cloth while the curtain falls over the hero
    sectionCurtain(() => { root.setAttribute('data-palette', next); flushSync(() => setPalette(next)); dropCurtain(next) }, next, theme)
  }

  // KEEP THE SCROLL POSITION ON RELOAD: the page is put straight back (instantly, no smooth scrolling) where it was.
  // It is re-applied once the fonts / images have loaded (they can change the page height), and stops as soon as
  // the visitor scrolls or touches the page, or after 1.5s.
  useEffect(() => {
    try { if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual' } catch {}
    let saved = 0
    try { saved = parseInt(sessionStorage.getItem('scrollY') || '0', 10) || 0 } catch {}
    const events = ['wheel', 'touchstart', 'keydown', 'mousedown']
    let stop = false, timer = 0
    const restore = () => { if (!stop && saved > 0) window.scrollTo({ top: saved, left: 0, behavior: 'instant' }) }
    const finish = () => {
      stop = true; restoring.current = false
      events.forEach((ev) => window.removeEventListener(ev, finish))
      window.removeEventListener('load', restore)
    }
    const save = () => {
      if (restoring.current) return
      try { sessionStorage.setItem('scrollY', String(Math.round(window.scrollY))) } catch {}
    }
    if (saved > 0) {
      events.forEach((ev) => window.addEventListener(ev, finish, { passive: true }))
      window.addEventListener('load', restore)
      restore()
      requestAnimationFrame(restore)
      document.fonts?.ready?.then(restore)
      timer = setTimeout(finish, 1500)
    } else restoring.current = false
    window.addEventListener('scroll', save, { passive: true })
    window.addEventListener('pagehide', save)
    return () => {
      clearTimeout(timer); finish()
      window.removeEventListener('scroll', save); window.removeEventListener('pagehide', save)
    }
  }, [])

  useEffect(() => { emailjs.init({ publicKey: 'cthc9fnb-RXexLO8L' }) }, [])

  // typing effect
  useEffect(() => {
    let ri = 0, ci = 0, del = false, id
    const tick = () => {
      const cur = roles[ri]
      if (typed.current) typed.current.textContent = cur.slice(0, del ? --ci : ++ci)
      if (!del && ci === cur.length) { del = true; id = setTimeout(tick, 1800); return }
      if (del && ci === 0) { del = false; ri = (ri + 1) % roles.length }
      id = setTimeout(tick, del ? 45 : 90)
    }
    id = setTimeout(tick, 1400)
    return () => clearTimeout(id)
  }, [])

  // scroll reveal (replays), active nav, progress line
  useEffect(() => {
    const rev = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.intersectionRatio >= 0.12) e.target.classList.add('in')
      else if (e.intersectionRatio === 0) e.target.classList.remove('in')
    }), { threshold: [0, 0.12] })
    document.querySelectorAll('.rv').forEach((el) => rev.observe(el))
    const nv = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { threshold: 0.35 })
    document.querySelectorAll('section[id]').forEach((s) => nv.observe(s))
    const onScroll = () => {
      setTop(window.scrollY > 400)
      const d = document.documentElement
      if (bar.current) bar.current.style.height = `${(window.scrollY / Math.max(d.scrollHeight - d.clientHeight, 1)) * 100}%`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { rev.disconnect(); nv.disconnect(); window.removeEventListener('scroll', onScroll) }
  }, [])

  const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  const submit = (e) => {
    e.preventDefault()
    const { name, email, subject, message } = e.target
    setSending(true)
    emailjs
      .send('service_6ymf1qa', 'template_8wxi3sq', { from_name: name.value, from_email: email.value, subject: subject.value, message: message.value })
      .then(() => { alert('✅ Message sent successfully!'); form.current.reset() })
      .catch((err) => { console.log(err); alert('❌ Failed to send message.') })
      .finally(() => setSending(false))
  }

  const ticker = Object.values(skills).flat()

  return (
    <>
      <div className="vprogress"><div ref={bar} /></div>

      <header className="topbar">
        <a className="logo" href="#home" onClick={(e) => { e.preventDefault(); go('home') }}>NANDA KUMAR<i>.</i></a>
        <ul>
          {nav.map((n) => (
            <li key={n}><a href={`#${n}`} className={active === n ? 'on' : ''} onClick={(e) => { e.preventDefault(); go(n) }}>{n}</a></li>
          ))}
        </ul>
        <div className="right">
          <span className="avail"><i />Available for work</span>
          <div className="btns">
            <button className="theme-btn" onClick={switchTheme} aria-label="Switch light and dark theme" title="Light / dark"><FaAdjust /></button>
            <button className="theme-btn pal-btn" onClick={switchPalette} aria-pressed={palette === 'coral'} aria-label={palette === 'blue' ? 'Switch to coral colours' : 'Switch to blue colours'} title={palette === 'blue' ? 'Coral colours' : 'Blue colours'}><FaPalette /></button>
          </div>
        </div>
      </header>

      <section id="home" className="hero" ref={heroRef}>
        {/* ten tiles: each one flips (one after another) to the opposite shade when the theme changes */}
        <div className="bands" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <span className="bd" key={i} style={{ '--i': i }}>
              <span className="bi">
                <span className="ff" style={{ background: PALS[heroPal][i] }} />
                <span className="fb" style={{ background: PALS[heroPal][9 - i] }} />
              </span>
            </span>
          ))}
        </div>
        {/* the theatre curtain that falls over the tiles when the colour palette changes */}
        <canvas className="drape" ref={cvRef} aria-hidden="true" />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="status"><i />Open to opportunities</p>
            <h1>Hi, I'm<br /><span>Nanda Kumar.</span></h1>
            <p className="role"><span ref={typed} /><b className="caret" /></p>
            <p className="lead">I build clean, performant digital products, turning ideas into reliable software with thoughtful design and well-structured code.</p>
            <div className="cta">
              <button className="btn solid" onClick={() => go('projects')}>View My Work</button>
              <button className="btn ghost" onClick={() => go('contact')}>Get In Touch →</button>
            </div>
            <div className="socials">
              <a href="https://github.com/rsnkm007" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/nanda-kumar-m-78a816202/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="https://twitter.com/rsnkm007" target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter /></a>
              <a href="mailto:rsnkm007@gmail.com" aria-label="Email"><FaEnvelope /></a>
              <a className="resume" href="https://drive.google.com/file/d/1xy11V0JJ1rqKS6e7seOfQppJczePG-wh/view?usp=drive_link" target="_blank" rel="noreferrer"><FaDownload /> Resume</a>
            </div>
          </div>
          <div className="hero-side" aria-hidden="true"><span>FULL STACK DEVELOPER</span><b>MCA · Mysuru</b></div>
        </div>
      </section>

      <div className="marquee"><div className="track">{[...ticker, ...ticker].map((t, i) => <span key={i}>{t}<b>●</b></span>)}</div></div>

      <Sec id="about" n="01" eyebrow="About Me" title="Building software that is efficient, scalable and easy to use.">
        <div className="about">
          <div className="rv">
            <p>I'm a Full Stack Web Developer and MCA graduate with hands-on experience designing and shipping responsive web applications. I enjoy solving real-world problems with React, Node.js, JavaScript and MySQL, and I keep sharpening my software engineering fundamentals.</p>
            <p>My work spans healthcare, e-commerce and blood-bank management systems, where clear structure and a smooth user experience matter most.</p>
          </div>
          <div className="stats">
            {stats.map(([l, n, s], i) => <div className="stat rv" style={{ '--d': i }} key={l}><strong><Counter to={n} suffix={s} /></strong><span>{l}</span></div>)}
          </div>
        </div>
      </Sec>

      <Sec id="skills" n="02" eyebrow="Skills" title="What I work with.">
        <div className="skills">
          {Object.entries(skills).map(([cat, list], i) => (
            <div className="skill-row rv" style={{ '--d': i }} key={cat}>
              <h4>{cat}</h4>
              <div className="tags">{list.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="experience" n="03" eyebrow="Experience" title="Where I've worked.">
        <div className="timeline">
          {jobs.map((j) => (
            <article className="job rv" key={j.role}>
              <div className="logo-box">{j.logo}</div>
              <div>
                <p className="kicker">{j.period}</p>
                <h3>{j.role}</h3>
                <p className="sub">{j.company}</p>
                <p className="desc">{j.desc}</p>
                <div className="tags">{j.tags.map((t) => <span className="tag sm" key={t}>{t}</span>)}</div>
                {j.link && <a className="btn light" href={j.link} target="_blank" rel="noreferrer">View Project ↗</a>}
                {j.links && <div className="btn-row">{j.links.map(([label, url]) => <a className="btn light" key={label} href={url} target="_blank" rel="noreferrer">{label} ↗</a>)}</div>}
              </div>
              <div className="big"><strong>{typeof j.big === 'number' ? <Counter to={j.big} pad={2} /> : j.big}</strong><span>{j.unit}</span></div>
            </article>
          ))}
        </div>
      </Sec>

      <Sec id="projects" n="04" eyebrow="Projects" title="Things I've built.">
        {/* five vertical columns, one palette shade each; the hovered / focused one widens */}
        <div className="cols rv">
          {projects.map((p, i) => (
            <article className="col" key={p.title} style={{ '--c': `var(--pc${i})`, '--d': i }} tabIndex={0}>
              <span className="icon">{p.icon}</span>
              <div className="col-text">
                <small>{p.genre}</small>
                <h4>{p.title}</h4>
                <p>{p.desc}</p>
                <div className="tags">{p.tags.map((t) => <span className="tag sm" key={t}>{t}</span>)}</div>
                {p.link && <a className="btn light" href={p.link} target="_blank" rel="noreferrer">Open ↗</a>}
              </div>
            </article>
          ))}
        </div>
      </Sec>

      <Sec id="education" n="05" eyebrow="Education" title="Academic background." light>
        <div className="edu">
          {edu.map(([y, d, s, g], i) => (
            <div className="edu-row rv" style={{ '--d': i }} key={d}>
              <p className="kicker">{y}</p>
              <div><h4>{d}</h4><p>{s}</p></div>
              <span className="grade">{g}</span>
            </div>
          ))}
        </div>
        <h3 className="sub-h rv">Certifications</h3>
        <div className="grid">
          {certs.map(([i, n, s, y], k) => (
            <div className="tile cert rv" style={{ '--d': k, '--c': `var(--p${k + 1})` }} key={n}>
              <span className="icon">{i}</span>
              <div><h4>{n}</h4><p>{s}</p><span className="kicker">{y}</span></div>
            </div>
          ))}
        </div>
      </Sec>

      <Sec id="contact" n="06" eyebrow="Contact" title="Let's work together.">
        <div className="contact">
          <div className="rv">
            <p className="desc">Have a project in mind or just want to say hi? My inbox is always open.</p>
            {[['📧', 'Email', 'rsnkm007@gmail.com'], ['📱', 'Phone', '+91 9380112158'], ['📍', 'Location', 'Mysuru, Karnataka, India']].map(([i, l, t]) => (
              <div className="info" key={l}><span className="icon">{i}</span><div><small>{l}</small><b>{t}</b></div></div>
            ))}
          </div>
          <form ref={form} onSubmit={submit} className="rv">
            <label>Your Name<input name="name" placeholder="Your Name" required /></label>
            <label>Email Address<input type="email" name="email" placeholder="your@email.com" required /></label>
            <label>Subject<input name="subject" placeholder="Subject" required /></label>
            <label>Message<textarea name="message" placeholder="Write your message..." required /></label>
            <button className="btn solid full" disabled={sending}>{sending ? 'Sending...' : 'Send Message'}</button>
          </form>
        </div>
      </Sec>

      <footer>Designed & built by <b>Nanda Kumar</b> · 2026 · All rights reserved</footer>
      <button className={`totop ${top ? 'show' : ''}`} aria-label="Scroll to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
    </>
  )
}