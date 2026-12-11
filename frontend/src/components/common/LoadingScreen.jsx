import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router'
import '../../styles/LoadingScreen.css'

function Preloader() {
  return (
    <div className="app-preloader" role="status" aria-live="polite">
      <div className="app-preloader-mark">A</div>
      <div className="app-preloader-name">AROMAPRO</div>
      <div className="app-preloader-track" aria-hidden="true">
        <div className="app-preloader-progress"></div>
      </div>
      <span className="app-loading-accessible">Loading AromaPro</span>
    </div>
  )
}

function Skeleton() {
  return (
    <div className="app-skeleton" aria-label="Loading page content" aria-busy="true">
      <div className="app-skeleton-header">
        <span className="app-skeleton-logo shimmer"></span>
        <div className="app-skeleton-nav">
          {[0, 1, 2, 3].map((item) => (
            <span className="app-skeleton-nav-item shimmer" key={item}></span>
          ))}
        </div>
        <span className="app-skeleton-icon shimmer"></span>
      </div>

      <div className="app-skeleton-hero shimmer">
        <div className="app-skeleton-hero-content">
          <span className="app-skeleton-line app-skeleton-eyebrow"></span>
          <span className="app-skeleton-line app-skeleton-title"></span>
          <span className="app-skeleton-line app-skeleton-title app-skeleton-title-short"></span>
          <span className="app-skeleton-line app-skeleton-copy"></span>
          <span className="app-skeleton-line app-skeleton-copy app-skeleton-copy-short"></span>
          <span className="app-skeleton-button"></span>
        </div>
      </div>

      <div className="app-skeleton-section">
        <div className="app-skeleton-section-heading">
          <span className="app-skeleton-line app-skeleton-eyebrow"></span>
          <span className="app-skeleton-line app-skeleton-heading"></span>
        </div>
        <div className="app-skeleton-grid">
          {[0, 1, 2, 3].map((item) => (
            <div className="app-skeleton-card shimmer" key={item}>
              <span className="app-skeleton-card-image"></span>
              <span className="app-skeleton-line app-skeleton-card-title"></span>
              <span className="app-skeleton-line app-skeleton-card-copy"></span>
              <span className="app-skeleton-line app-skeleton-card-copy app-skeleton-copy-short"></span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function LoadingScreen({ children }) {
  const location = useLocation()
  const initialLoad = useRef(true)
  const [stage, setStage] = useState('preloader')

  useEffect(() => {
    const isInitialLoad = initialLoad.current
    initialLoad.current = false

    if (isInitialLoad) {
      const skeletonTimer = window.setTimeout(() => setStage('skeleton'), 650)
      const readyTimer = window.setTimeout(() => setStage('ready'), 1200)

      return () => {
        window.clearTimeout(skeletonTimer)
        window.clearTimeout(readyTimer)
      }
    }

    setStage('skeleton')
    const readyTimer = window.setTimeout(() => setStage('ready'), 450)

    return () => window.clearTimeout(readyTimer)
  }, [location.key])

  if (stage !== 'ready') {
    return stage === 'preloader' ? <Preloader /> : <Skeleton />
  }

  return children
}

export default LoadingScreen
