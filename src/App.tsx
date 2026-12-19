import { lazy, Suspense, useCallback } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { useHtmlLang, useT } from './i18n'
import { useApp } from './lib/appStore'
import { SharedCanvas } from './three/SharedCanvas'
import { SmoothScroll } from './motion/SmoothScroll'
import { Preloader } from './motion/Preloader'
import { PageTransition } from './motion/PageTransition'
import { Cursor } from './motion/Cursor'
import { Grain } from './motion/Grain'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { CartDrawer } from './shop/CartDrawer'
import Home from './pages/Home'

const Catalog = lazy(() => import('./pages/Catalog'))
const Product = lazy(() => import('./pages/Product'))
const Checkout = lazy(() => import('./pages/Checkout'))
const Thanks = lazy(() => import('./pages/Thanks'))
const NotFound = lazy(() => import('./pages/NotFound'))

function Shell() {
  useHtmlLang()
  const { t } = useT()
  const loaded = useApp((s) => s.loaded)
  const setLoaded = useApp((s) => s.setLoaded)
  const onPreloaded = useCallback(() => setLoaded(true), [setLoaded])

  return (
    <SmoothScroll>
      <a className="skip-link" href="#main">{t('common.skip')}</a>
      <SharedCanvas />
      <Header />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/thanks/:orderId" element={<Thanks />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <PageTransition />
      <Cursor />
      <Grain />
      {!loaded && <Preloader onComplete={onPreloaded} />}
    </SmoothScroll>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  )
}
