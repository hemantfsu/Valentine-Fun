import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const loveLetterLines = [
    "I don't know exactly when it happened...",
    "But somewhere along the way,",
    "you became the first person I want to share everything with.",
    "Your laugh. Your voice. Your presence.",
    "They make ordinary moments feel extraordinary.",
    "I hope you feel what I feel when you're here.",
    "Because this? This is something real.",
]

const PageLoveLetter = ({ recipientName, onNext }) => {
    const [visibleLines, setVisibleLines] = useState(0)
    const [showContinue, setShowContinue] = useState(false)

    useEffect(() => {
        // Reveal lines one by one
        const timer = setInterval(() => {
            setVisibleLines(prev => {
                if (prev < loveLetterLines.length) {
                    return prev + 1
                }
                clearInterval(timer)
                return prev
            })
        }, 1000)

        return () => clearInterval(timer)
    }, [])

    useEffect(() => {
        if (visibleLines >= loveLetterLines.length) {
            setTimeout(() => setShowContinue(true), 600)
        }
    }, [visibleLines])

    return (
        <div
            className="page"
            style={{
                overflow: 'auto',
                overflowX: 'hidden',
                WebkitOverflowScrolling: 'touch',
            }}
        >
            <div className="page-overlay" />

            <motion.div
                className="love-letter-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                {/* Title */}
                <motion.h2
                    className="display-text"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ marginBottom: '0.5rem', fontSize: 'clamp(1.5rem, 5vw, 2.2rem)' }}
                >
                    Dear {recipientName}...
                </motion.h2>

                {/* Love Letter */}
                <div className="love-letter">
                    {loveLetterLines.map((line, index) => (
                        <motion.p
                            key={index}
                            className="love-letter-line"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{
                                opacity: index < visibleLines ? 1 : 0,
                                y: index < visibleLines ? 0 : 10
                            }}
                            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                            style={{
                                color: index === loveLetterLines.length - 1
                                    ? 'var(--color-primary)'
                                    : 'var(--color-text-soft)',
                                fontWeight: index === loveLetterLines.length - 1 ? '400' : '300',
                            }}
                        >
                            {line}
                        </motion.p>
                    ))}
                </div>

                {/* Continue button */}
                <AnimatePresence>
                    {showContinue && (
                        <motion.button
                            className="btn-primary"
                            onClick={onNext}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            And now... 💭
                        </motion.button>
                    )}
                </AnimatePresence>
            </motion.div>

            {/* Soft ambient hearts */}
            <div style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
                zIndex: 5
            }}>
                {[...Array(6)].map((_, i) => (
                    <motion.div
                        key={i}
                        style={{
                            position: 'absolute',
                            fontSize: '0.8rem',
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            opacity: 0.2,
                        }}
                        animate={{
                            y: [-10, 10, -10],
                            opacity: [0.15, 0.25, 0.15],
                        }}
                        transition={{
                            duration: Math.random() * 3 + 3,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                            ease: 'easeInOut',
                        }}
                    >
                        💕
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default PageLoveLetter
