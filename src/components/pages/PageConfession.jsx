import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

const PageConfession = ({ recipientName, onNext }) => {
    const [showQuestion, setShowQuestion] = useState(false)
    const textRef = useRef(null)

    useEffect(() => {
        // Typewriter effect for the name
        const text = textRef.current
        if (text) {
            const chars = recipientName.split('')
            text.innerHTML = ''

            chars.forEach((char, i) => {
                const span = document.createElement('span')
                span.textContent = char
                span.style.opacity = '0'
                span.style.display = 'inline-block'
                text.appendChild(span)

                gsap.to(span, {
                    opacity: 1,
                    duration: 0.12,
                    delay: 1 + i * 0.12,
                    ease: 'power2.out',
                })
            })
        }

        // Show question after name appears
        const timer = setTimeout(() => {
            setShowQuestion(true)
        }, 1500 + recipientName.length * 120)

        return () => clearTimeout(timer)
    }, [recipientName])

    return (
        <div className="page confession-page">
            <div className="page-overlay" style={{ opacity: 0.6 }} />

            {/* Soft petal fall effect */}
            <div style={{
                position: 'absolute',
                inset: 0,
                overflow: 'hidden',
                pointerEvents: 'none',
                zIndex: 5
            }}>
                {[...Array(25)].map((_, i) => (
                    <motion.div
                        key={i}
                        style={{
                            position: 'absolute',
                            fontSize: `${Math.random() * 0.8 + 0.8}rem`,
                            left: `${Math.random() * 100}%`,
                            top: '-50px',
                        }}
                        animate={{
                            y: ['0vh', '110vh'],
                            x: [0, (Math.random() - 0.5) * 80],
                            rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
                            opacity: [0.7, 0.7, 0],
                        }}
                        transition={{
                            duration: Math.random() * 6 + 6,
                            repeat: Infinity,
                            delay: Math.random() * 4,
                            ease: 'linear',
                        }}
                    >
                        🌸
                    </motion.div>
                ))}
            </div>

            <motion.div
                className="confession-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
            >
                {/* Name with typewriter effect */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                >
                    <h1
                        ref={textRef}
                        className="display-text display-text-large"
                        style={{
                            color: '#ff4d6d',
                            fontStyle: 'italic',
                            marginBottom: '1.5rem',
                        }}
                    >
                        {recipientName}
                    </h1>
                </motion.div>

                {/* The Question */}
                {showQuestion && (
                    <motion.div
                        initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 1.5, ease: [0.4, 0, 0.2, 1] }}
                    >
                        <h2
                            className="confession-question"
                            style={{
                                marginBottom: '1.5rem',
                            }}
                        >
                            Will you be my Valentine?
                        </h2>

                        {/* Heart pulse effect */}
                        <motion.div
                            style={{
                                fontSize: '4rem',
                                marginTop: '1rem',
                                filter: 'drop-shadow(0 0 20px rgba(255, 77, 109, 0.6))',
                            }}
                            animate={{
                                scale: [1, 1.15, 1, 1.12, 1],
                            }}
                            transition={{
                                duration: 1.2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            💗
                        </motion.div>
                    </motion.div>
                )}

                {/* Continue button */}
                {showQuestion && (
                    <motion.button
                        className="btn-primary"
                        onClick={onNext}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.5, duration: 0.8 }}
                        whileHover={{ scale: 1.05 }}
                        style={{
                            marginTop: '2rem',
                        }}
                    >
                        Yes! 💝
                    </motion.button>
                )}
            </motion.div>

            {/* Warm glow expanding from center */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '250px',
                    height: '250px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255, 77, 109, 0.35) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
                animate={showQuestion ? {
                    scale: [1, 2.5, 1],
                    opacity: [0.5, 0.3, 0.5],
                } : {}}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            {/* Secondary golden glow */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: '55%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '150px',
                    height: '150px',
                    borderRadius: '50%',
                    background: 'radial-gradient(circle, rgba(255, 215, 0, 0.15) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
                animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.5,
                }}
            />
        </div>
    )
}

export default PageConfession
