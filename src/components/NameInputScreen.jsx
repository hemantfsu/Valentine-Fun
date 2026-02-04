import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

const NameInputScreen = ({ onSubmit, isTransitioning }) => {
    const [name, setName] = useState('')
    const [isFocused, setIsFocused] = useState(false)
    const inputRef = useRef(null)

    useEffect(() => {
        // Auto-focus input after animation on desktop only
        const timer = setTimeout(() => {
            if (window.innerWidth > 768) {
                inputRef.current?.focus()
            }
        }, 1200)
        return () => clearTimeout(timer)
    }, [])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (name.trim()) {
            onSubmit(name.trim())
        }
    }

    const handleInputChange = (e) => {
        setName(e.target.value)
    }

    return (
        <motion.div
            className="name-input-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: isTransitioning ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
            {/* Ambient background particles */}
            <div className="particles-container">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            width: `${Math.random() * 4 + 2}px`,
                            height: `${Math.random() * 4 + 2}px`,
                        }}
                        animate={{
                            y: [-20, -80],
                            opacity: [0, 0.5, 0],
                            scale: [0.5, 1, 0.5],
                        }}
                        transition={{
                            duration: Math.random() * 5 + 5,
                            repeat: Infinity,
                            delay: Math.random() * 5,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </div>

            <motion.form
                className="name-input-container"
                onSubmit={handleSubmit}
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            >
                {/* Decorative heart */}
                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ duration: 1, delay: 0.5, type: 'spring', stiffness: 100 }}
                    style={{ fontSize: '3.5rem', marginBottom: '0.5rem' }}
                >
                    💝
                </motion.div>

                <motion.label
                    className="name-input-label"
                    htmlFor="name-input"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    What's your name?
                </motion.label>

                <motion.div
                    style={{ position: 'relative', width: '100%', maxWidth: '350px' }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    <input
                        ref={inputRef}
                        id="name-input"
                        type="text"
                        className="name-input"
                        placeholder="Enter your name..."
                        value={name}
                        onChange={handleInputChange}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                        autoComplete="off"
                        autoCapitalize="words"
                    />

                    {/* Glowing effect when focused */}
                    {isFocused && (
                        <motion.div
                            style={{
                                position: 'absolute',
                                inset: 0,
                                borderRadius: '50px',
                                pointerEvents: 'none',
                                boxShadow: '0 0 30px rgba(255, 77, 109, 0.3)',
                            }}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1, scale: 1.02 }}
                            transition={{ duration: 0.3 }}
                        />
                    )}
                </motion.div>

                <motion.button
                    type="submit"
                    className="btn-primary"
                    disabled={!name.trim()}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    whileTap={{ scale: 0.98 }}
                >
                    Begin ✨
                </motion.button>

                <motion.p
                    style={{
                        fontSize: '0.85rem',
                        color: 'rgba(255, 255, 255, 0.4)',
                        marginTop: '1.5rem',
                        fontFamily: 'var(--font-display)',
                        letterSpacing: '0.1em',
                        textAlign: 'center',
                    }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8, delay: 1.5 }}
                >
                    Something special awaits you...
                </motion.p>
            </motion.form>
        </motion.div>
    )
}

export default NameInputScreen
