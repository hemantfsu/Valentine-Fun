import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const storyTexts = [
    {
        main: "Every story has a beginning...",
        sub: "Ours started with a moment I'll never forget"
    },
    {
        main: "In a world of millions...",
        sub: "My heart found its way to you"
    },
    {
        main: "Time seems to stop...",
        sub: "Whenever I'm with you"
    },
    {
        main: "You're not just a person...",
        sub: "You're my favorite feeling"
    }
]

const ScrollSection = ({ text, index, onNext, isLast }) => {
    const ref = useRef(null)
    const isInView = useInView(ref, { amount: 0.6 })

    return (
        <motion.div
            ref={ref}
            className="scroll-section"
            style={{
                flexDirection: 'column',
                gap: '1rem',
            }}
        >
            <motion.h2
                className="display-text"
                initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
                animate={{
                    opacity: isInView ? 1 : 0,
                    y: isInView ? 0 : 40,
                    filter: isInView ? 'blur(0px)' : 'blur(8px)'
                }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
                {text.main}
            </motion.h2>

            <motion.p
                className="body-text"
                initial={{ opacity: 0, y: 25 }}
                animate={{
                    opacity: isInView ? 0.8 : 0,
                    y: isInView ? 0 : 25
                }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            >
                {text.sub}
            </motion.p>

            {isLast && isInView && (
                <motion.button
                    className="btn-primary"
                    onClick={onNext}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.6 }}
                    whileTap={{ scale: 0.98 }}
                    style={{ marginTop: '1.5rem' }}
                >
                    Continue ✨
                </motion.button>
            )}
        </motion.div>
    )
}

const PageScrollStory = ({ onNext }) => {
    const containerRef = useRef(null)
    const [scrollY, setScrollY] = useState(0)

    useEffect(() => {
        const handleScroll = () => {
            if (containerRef.current) {
                setScrollY(containerRef.current.scrollTop)
            }
        }

        const container = containerRef.current
        container?.addEventListener('scroll', handleScroll, { passive: true })
        return () => container?.removeEventListener('scroll', handleScroll)
    }, [])

    return (
        <div
            ref={containerRef}
            className="page scroll-story-page"
            style={{
                overflow: 'auto',
                overflowX: 'hidden',
                minHeight: '100vh',
                maxHeight: '100vh',
                scrollBehavior: 'smooth',
                padding: 0,
                WebkitOverflowScrolling: 'touch',
            }}
        >
            {/* Parallax background gradient */}
            <motion.div
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: `radial-gradient(circle at 50% ${30 + scrollY * 0.02}%, rgba(255, 77, 109, 0.1) 0%, transparent 50%)`,
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
            />

            {storyTexts.map((text, index) => (
                <ScrollSection
                    key={index}
                    text={text}
                    index={index}
                    onNext={onNext}
                    isLast={index === storyTexts.length - 1}
                />
            ))}
        </div>
    )
}

export default PageScrollStory
