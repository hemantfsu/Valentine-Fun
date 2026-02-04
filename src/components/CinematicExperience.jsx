import { useState, useContext, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas } from '@react-three/fiber'
import { NamesContext } from '../App'
import Scene3D from './Scene3D'
import PageEntry from './pages/PageEntry'
import PageScrollStory from './pages/PageScrollStory'
import PageLoveMoments from './pages/PageLoveMoments'
import PageLoveLetter from './pages/PageLoveLetter'
import PageConfession from './pages/PageConfession'
import PageFinal from './pages/PageFinal'

const pages = [
    { id: 0, component: PageEntry },
    { id: 1, component: PageScrollStory },
    { id: 2, component: PageLoveMoments },
    { id: 3, component: PageLoveLetter },
    { id: 4, component: PageConfession },
    { id: 5, component: PageFinal },
]

const CinematicExperience = () => {
    const { recipientName } = useContext(NamesContext)
    const [currentPage, setCurrentPage] = useState(0)
    const [isTransitioning, setIsTransitioning] = useState(false)
    const containerRef = useRef(null)

    const goToPage = (pageIndex) => {
        if (isTransitioning || pageIndex === currentPage) return
        if (pageIndex < 0 || pageIndex >= pages.length) return

        setIsTransitioning(true)
        setTimeout(() => {
            setCurrentPage(pageIndex)
            setTimeout(() => setIsTransitioning(false), 600)
        }, 300)
    }

    const nextPage = () => goToPage(currentPage + 1)
    const prevPage = () => goToPage(currentPage - 1)

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
                e.preventDefault()
                nextPage()
            } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
                e.preventDefault()
                prevPage()
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        return () => window.removeEventListener('keydown', handleKeyDown)
    }, [currentPage, isTransitioning])

    const CurrentPageComponent = pages[currentPage].component

    return (
        <motion.div
            ref={containerRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            style={{
                width: '100%',
                height: '100vh',
                height: '100dvh',
                overflow: 'hidden',
                position: 'relative',
            }}
        >
            {/* 3D Canvas Background */}
            <div className="canvas-container">
                <Canvas
                    camera={{ position: [0, 0, 5], fov: 50 }}
                    dpr={[1, 1.5]}
                    gl={{
                        antialias: true,
                        alpha: true,
                        powerPreference: 'high-performance'
                    }}
                    style={{ touchAction: 'none' }}
                >
                    <Scene3D currentPage={currentPage} />
                </Canvas>
            </div>

            {/* Page Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentPage}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isTransitioning ? 0 : 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                    style={{
                        width: '100%',
                        height: '100%',
                        position: 'relative',
                    }}
                >
                    <CurrentPageComponent
                        recipientName={recipientName}
                        onNext={nextPage}
                        onPrev={prevPage}
                        isLast={currentPage === pages.length - 1}
                        isFirst={currentPage === 0}
                    />
                </motion.div>
            </AnimatePresence>

            {/* Navigation Dots */}
            <nav className="nav-dots" aria-label="Page navigation">
                {pages.map((page, index) => (
                    <motion.button
                        key={page.id}
                        className={`nav-dot ${currentPage === index ? 'active' : ''}`}
                        onClick={() => goToPage(index)}
                        whileTap={{ scale: 0.9 }}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 + 0.5 }}
                        aria-label={`Go to page ${index + 1}`}
                    />
                ))}
            </nav>
        </motion.div>
    )
}

export default CinematicExperience
