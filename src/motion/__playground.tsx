// TEMPORARY playground — deleted after verification.
import { StrictMode, useCallback, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, useLocation } from 'react-router'
import '../styles/global.css'
import { useApp } from '../lib/appStore'
import { SmoothScroll } from './SmoothScroll'
import { Preloader } from './Preloader'
import { PageTransition, TransitionLink } from './PageTransition'
import { Cursor } from './Cursor'
import { Grain } from './Grain'
import { SoundToggle } from './SoundToggle'
import { AnimatedNumber, HorizontalScroll, Magnetic, Marquee, Parallax, Reveal, RollText, SplitReveal } from './primitives'

const box = (h: number, hue = 0): React.CSSProperties => ({
  height: h, background: `linear-gradient(${140 + hue}deg, var(--c-graphite-2), var(--c-night-2) 60%, var(--c-silver-700))`,
})

function PageA() {
  const [n, setN] = useState(12400)
  return (
    <>
      <section style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 'var(--gutter)' }}>
        <div style={{ textAlign: 'center' }}>
          <p className="eyebrow">Срібло 925</p>
          <SplitReveal as="h1" trigger="mount" style={{ fontSize: 'var(--t-display)' }}>Срібло, що тримає світло</SplitReveal>
          <div style={{ marginTop: 'var(--s-6)', display: 'flex', gap: 'var(--s-5)', justifyContent: 'center' }}>
            <Magnetic><button id="mag" data-cursor="Дивитись" style={{ padding: '1rem 2rem', border: '1px solid var(--c-line-strong)', borderRadius: 999 }}>Колекція</button></Magnetic>
            <button id="plus" onClick={() => setN((v) => v + 3150)} className="price"><AnimatedNumber value={n} format={(v) => `${Math.round(v).toLocaleString('uk')} ₴`} /></button>
          </div>
        </div>
      </section>
      <section style={{ padding: 'var(--s-8) var(--gutter)' }}>
        <SplitReveal as="h2" type="lines" style={{ fontSize: 'var(--t-h2)', maxWidth: '16ch' }}>Кожна каблучка народжується вночі, коли метал слухняний і тихий</SplitReveal>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 'var(--s-5)', marginTop: 'var(--s-7)' }}>
          <Reveal direction="up"><div style={box(420)} data-cursor="Відкрити" /></Reveal>
          <Parallax speed={0.25}><Reveal direction="center" delay={0.1}><div style={box(520, 60)} /></Reveal></Parallax>
          <Reveal direction="left" delay={0.2}><div style={box(380, 120)} /></Reveal>
        </div>
      </section>
      <section id="marquee" style={{ padding: 'var(--s-7) 0', borderBlock: '1px solid var(--c-line)' }}>
        <Marquee>
          {['Каблучки', 'Ланцюжки', 'Сережки', 'Браслети', 'Підвіски'].map((w) => (
            <span key={w} className="serif italic" style={{ fontSize: 'var(--t-h1)', color: 'var(--c-silver-100)', paddingRight: '0.6em' }}>{w} <span style={{ color: 'var(--c-silver-700)' }}>—</span></span>
          ))}
        </Marquee>
      </section>
      <HorizontalScroll trackClassName="" style={{ background: 'var(--c-night-2)' }}>
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} data-cursor="Тягни" style={{ width: '38vw', height: '100vh', padding: 'var(--s-6) var(--s-4)', display: 'flex', alignItems: 'center' }}>
            <div style={{ ...box(460, i * 30), width: '100%', display: 'grid', placeItems: 'end start', padding: 'var(--s-4)' }}>
              <span className="serif" style={{ fontSize: 'var(--t-h3)', color: 'var(--c-silver-100)' }}>0{i + 1}</span>
            </div>
          </div>
        ))}
      </HorizontalScroll>
      <section style={{ padding: 'var(--s-8) var(--gutter)', minHeight: '80vh' }}>
        <SplitReveal as="h2" type="words" style={{ fontSize: 'var(--t-h1)' }}>Тиша після ковальського молота</SplitReveal>
        <input placeholder="email" style={{ marginTop: 'var(--s-6)', background: 'transparent', border: '1px solid var(--c-line)', padding: '1rem' }} />
      </section>
    </>
  )
}

function PageB() {
  return (
    <section style={{ minHeight: '160vh', padding: 'calc(var(--s-8) + 40px) var(--gutter)' }}>
      <SplitReveal as="h1" trigger="scroll" style={{ fontSize: 'var(--t-h1)' }}>Друга сторінка</SplitReveal>
      <Reveal direction="right" style={{ marginTop: 'var(--s-6)' }}><div style={box(500, 200)} /></Reveal>
    </section>
  )
}

function Shell() {
  const loaded = useApp((s) => s.loaded)
  const setLoaded = useApp((s) => s.setLoaded)
  const done = useCallback(() => setLoaded(true), [setLoaded])
  const { search } = useLocation()
  const b = search.includes('page=b')
  return (
    <SmoothScroll>
      <header style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50, display: 'flex', gap: 'var(--s-5)', padding: 'var(--s-4) var(--gutter)', alignItems: 'center' }}>
        <TransitionLink id="toA" to="/motion-playground.html" className="eyebrow"><RollText>Головна</RollText></TransitionLink>
        <TransitionLink id="toB" to="/motion-playground.html?page=b" className="eyebrow"><RollText>Друга сторінка</RollText></TransitionLink>
        <TransitionLink id="toM" to="/motion-playground.html#marquee" className="eyebrow"><RollText>Марquee</RollText></TransitionLink>
        <span style={{ flex: 1 }} />
        <SoundToggle showLabel />
      </header>
      <main>{b ? <PageB /> : <PageA />}</main>
      <PageTransition />
      <Cursor />
      <Grain />
      {!loaded && <Preloader onComplete={done} />}
    </SmoothScroll>
  )
}

createRoot(document.getElementById('root')!).render(<StrictMode><BrowserRouter><Shell /></BrowserRouter></StrictMode>)
