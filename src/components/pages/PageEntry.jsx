import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'

const PageEntry = ({ recipientName, onNext }) => {
    const contentRef = useRef(null)
    const textRef = useRef(null)

    useEffect(() => {
        // GSAP timeline for cinematic text reveal
        const tl = gsap.timeline({ delay: 0.5 })

        tl.from(textRef.current, {
            opacity: 0,
            y: 30,
            filter: 'blur(10px)',
            duration: 2,
            ease: 'power3.out'
        })

        return () => tl.kill()
    }, [])

    return (
        <div className="page" style={{ position: 'relative' }}>
            <div className="page-overlay" />

            <motion.div
                ref={contentRef}
                className="entry-content"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1.5 }}
            >
                {/* Greeting */}
                <motion.div
                    ref={textRef}
                    className="entry-greeting"
                    style={{ opacity: 1 }}
                >
                    <motion.h1
                        className="display-text display-text-large"
                        initial={{ scale: 0.9 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 2, ease: [0.4, 0, 0.2, 1] }}
                    >
                        Hey{' '}
                        <motion.span
                            style={{
                                color: '#ff4d6d',
                                fontStyle: 'italic',
                                display: 'inline-block',
                            }}
                            animate={{
                                textShadow: [
                                    '0 0 20px rgba(255, 77, 109, 0.5)',
                                    '0 0 40px rgba(255, 77, 109, 0.8)',
                                    '0 0 20px rgba(255, 77, 109, 0.5)',
                                ],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                        >
                            {recipientName}
                        </motion.span>
                        ...
                    </motion.h1>

                    <motion.p
                        className="body-text"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2.5, duration: 1 }}
                        style={{ marginTop: '1.5rem' }}
                    >
                        Something beautiful awaits you ✨
                    </motion.p>
                </motion.div>

                {/* CTA Button */}
                <motion.div
                    className="entry-cta"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.5, duration: 1 }}
                >
                    <motion.button
                        className="btn-primary"
                        onClick={onNext}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                        style={{
                            fontSize: 'clamp(1rem, 3vw, 1.3rem)',
                            padding: '1rem 2.5rem'
                        }}
                    >
                        Step into my heart 🤍
                    </motion.button>
                </motion.div>
            </motion.div>

            {/* Ambient light effect - pulsing */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '350px',
                    height: '350px',
                    background: 'radial-gradient(circle, rgba(255, 77, 109, 0.2) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
                animate={{
                    scale: [1, 1.3, 1],
                    opacity: [0.4, 0.7, 0.4],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                }}
            />

            {/* Secondary glow */}
            <motion.div
                style={{
                    position: 'absolute',
                    top: '40%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: '200px',
                    height: '200px',
                    background: 'radial-gradient(circle, rgba(255, 215, 0, 0.1) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    zIndex: 0,
                }}
                animate={{
                    scale: [1.2, 1, 1.2],
                    opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1,
                }}
            />
        </div>
    )
}

export default PageEntry
