import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const PageFinal = () => {
    const [showSignature, setShowSignature] = useState(false)
    const [fadeToWhite, setFadeToWhite] = useState(false)

    useEffect(() => {
        const signatureTimer = setTimeout(() => setShowSignature(true), 2500)
        const fadeTimer = setTimeout(() => setFadeToWhite(true), 10000)
        return () => {
            clearTimeout(signatureTimer)
            clearTimeout(fadeTimer)
        }
    }, [])

    return (
        <div className="page final-page">
            <div className="page-overlay" style={{ opacity: 0.4 }} />

            <motion.div
                className="final-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
            >
                {/* Final messages */}
                <div className="final-message">
                    <motion.p
                        className="final-line"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 1 }}
                    >
                        This was made with intention.
                    </motion.p>

                    <motion.p
                        className="final-line"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 1 }}
                    >
                        With honesty.
                    </motion.p>

                    <motion.p
                        className="final-line"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.9, duration: 1 }}
                        style={{ color: 'var(--color-primary)' }}
                    >
                        With love.
                    </motion.p>
                </div>

                {/* Signature */}
                {showSignature && (
                    <motion.div
                        className="final-signature"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5 }}
                    >
                        <motion.span
                            style={{
                                display: 'inline-block',
                                fontSize: '3.5rem',
                                marginBottom: '1rem',
                                filter: 'drop-shadow(0 0 15px rgba(255, 77, 109, 0.5))',
                            }}
                            animate={{
                                rotate: [0, 8, -8, 0],
                                scale: [1, 1.08, 1],
                            }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            🌹
                        </motion.span>

                        <motion.p
                            className="signature-text"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 1 }}
                        >
                            — With all my heart 💕
                        </motion.p>
                    </motion.div>
                )}

                {/* Forever message */}
                <motion.p
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: 'clamp(0.9rem, 2vw, 1.1rem)',
                        color: 'rgba(255, 245, 248, 0.4)',
                        marginTop: '2rem',
                        letterSpacing: '0.25em',
                        textTransform: 'uppercase',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 5, duration: 2 }}
                >
                    Forever & Always ∞
                </motion.p>
            </motion.div>

            {/* Hearts floating up */}
            <div style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
                zIndex: 5
            }}>
                {[...Array(20)].map((_, i) => (
                    <motion.div
                        key={i}
                        style={{
                            position: 'absolute',
                            fontSize: `${Math.random() * 0.8 + 0.6}rem`,
                            left: `${Math.random() * 100}%`,
                            bottom: '-50px',
                            opacity: 0.5,
                        }}
                        animate={{
                            y: [0, -window.innerHeight - 100],
                            x: [0, (Math.random() - 0.5) * 60],
                            opacity: [0.5, 0.5, 0],
                            rotate: [0, 180],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 5,
                            repeat: Infinity,
                            delay: Math.random() * 3,
                            ease: 'easeOut',
                        }}
                    >
                        {['💕', '💗', '💖', '💝', '❤️', '✨'][Math.floor(Math.random() * 6)]}
                    </motion.div>
                ))}
            </div>

            {/* Ambient glows */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: '40%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '300px',
                    height: '300px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255, 77, 109, 0.2) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            {/* Slow fade to soft pink */}
            <motion.div
                style={{
                    position: 'fixed',
                    inset: 0,
                    background: 'linear-gradient(180deg, #fff5f8 0%, #ffe8ed 100%)',
                    pointerEvents: 'none',
                    zIndex: 100,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: fadeToWhite ? 0.85 : 0 }}
                transition={{ duration: 6 }}
            />
        </div>
    )
}

export default PageFinal
