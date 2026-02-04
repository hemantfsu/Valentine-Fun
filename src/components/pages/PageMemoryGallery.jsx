import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const memories = [
    { id: 1, icon: '📸', label: 'Our First Photo' },
    { id: 2, icon: '🎬', label: 'Movie Night' },
    { id: 3, icon: '🌅', label: 'Sunset Together' },
    { id: 4, icon: '🎂', label: 'Celebrations' },
    { id: 5, icon: '🌸', label: 'Spring Walks' },
    { id: 6, icon: '⭐', label: 'Stargazing' },
]

const MemoryFrame = ({ memory, index }) => {
    const [isHovered, setIsHovered] = useState(false)

    return (
        <motion.div
            className="gallery-frame"
            initial={{ opacity: 0, y: 50, rotateY: -15 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{
                delay: index * 0.15,
                duration: 0.8,
                ease: [0.4, 0, 0.2, 1]
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            whileHover={{
                scale: 1.05,
                rotateY: 5,
                z: 50,
                transition: { duration: 0.3 }
            }}
            style={{
                perspective: '1000px',
                transformStyle: 'preserve-3d',
            }}
        >
            <div className="gallery-placeholder">
                <motion.span
                    className="gallery-placeholder-icon"
                    animate={isHovered ? {
                        scale: [1, 1.2, 1],
                        rotate: [0, 5, -5, 0]
                    } : {}}
                    transition={{ duration: 0.5 }}
                >
                    {memory.icon}
                </motion.span>
                <span className="gallery-placeholder-text">{memory.label}</span>
            </div>

            {/* Shine effect on hover */}
            <AnimatePresence>
                {isHovered && (
                    <motion.div
                        initial={{ opacity: 0, x: '-100%' }}
                        animate={{ opacity: 0.3, x: '100%' }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6 }}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '50%',
                            height: '100%',
                            background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent)',
                            pointerEvents: 'none',
                        }}
                    />
                )}
            </AnimatePresence>

            {/* Frame glow */}
            <motion.div
                animate={{
                    boxShadow: isHovered
                        ? '0 0 30px rgba(255, 215, 0, 0.3), inset 0 0 20px rgba(255, 77, 109, 0.1)'
                        : '0 0 0 transparent'
                }}
                style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '10px',
                    pointerEvents: 'none',
                }}
            />
        </motion.div>
    )
}

const PageMemoryGallery = ({ onNext }) => {
    return (
        <div className="page">
            <div className="page-overlay" />

            <motion.div
                className="gallery-container"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                {/* Title */}
                <motion.div
                    className="gallery-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 className="display-text">
                        Space for Our Memories
                    </h2>
                    <motion.p
                        className="body-text"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.7 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        style={{ marginTop: '1rem' }}
                    >
                        Each frame waiting to be filled with moments we'll create together...
                    </motion.p>
                </motion.div>

                {/* Gallery Grid */}
                <div className="gallery-grid">
                    {memories.map((memory, index) => (
                        <MemoryFrame
                            key={memory.id}
                            memory={memory}
                            index={index}
                        />
                    ))}
                </div>

                {/* Continue button */}
                <motion.div
                    style={{
                        display: 'flex',
                        justifyContent: 'center',
                        marginTop: '3rem',
                    }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                >
                    <motion.button
                        className="btn-subtle"
                        onClick={onNext}
                        whileHover={{ scale: 1.05 }}
                    >
                        Something important... 💫
                    </motion.button>
                </motion.div>
            </motion.div>

            {/* Floating dust particles effect */}
            <div style={{
                position: 'absolute',
                inset: 0,
                pointerEvents: 'none',
                overflow: 'hidden',
                zIndex: 5
            }}>
                {[...Array(30)].map((_, i) => (
                    <motion.div
                        key={i}
                        style={{
                            position: 'absolute',
                            width: '3px',
                            height: '3px',
                            borderRadius: '50%',
                            background: 'rgba(255, 215, 0, 0.4)',
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                        }}
                        animate={{
                            y: [-20, -50],
                            x: [0, (Math.random() - 0.5) * 30],
                            opacity: [0, 0.8, 0],
                            scale: [0.5, 1, 0.5],
                        }}
                        transition={{
                            duration: Math.random() * 4 + 4,
                            repeat: Infinity,
                            delay: Math.random() * 4,
                            ease: 'easeInOut',
                        }}
                    />
                ))}
            </div>
        </div>
    )
}

export default PageMemoryGallery
