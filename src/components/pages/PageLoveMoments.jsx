import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const loveMoments = [
    {
        icon: '💫',
        title: 'First Meeting',
        message: 'The moment our eyes met, I knew something magical was about to begin...',
        color: '#ff6b9d'
    },
    {
        icon: '💭',
        title: 'Late Night Talks',
        message: 'Those conversations that made hours feel like minutes...',
        color: '#ff85a1'
    },
    {
        icon: '🌙',
        title: 'Quiet Moments',
        message: 'Sometimes silence with you speaks louder than any words...',
        color: '#c73b5c'
    },
    {
        icon: '✨',
        title: 'Your Smile',
        message: 'The way you smile lights up my entire world...',
        color: '#ff4d6d'
    },
    {
        icon: '🌸',
        title: 'Little Things',
        message: 'Every small gesture, every tiny detail... I treasure them all...',
        color: '#ff9eb5'
    },
    {
        icon: '💝',
        title: 'This Feeling',
        message: 'What I feel for you grows deeper every single day...',
        color: '#e83f6f'
    },
]

const MomentCard = ({ moment, index, isSelected, onClick }) => {
    return (
        <motion.button
            className={`moment-card ${isSelected ? 'active' : ''}`}
            onClick={onClick}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{
                delay: index * 0.08,
                duration: 0.5,
                ease: [0.4, 0, 0.2, 1]
            }}
            whileTap={{ scale: 0.95 }}
            style={{
                borderColor: isSelected ? moment.color : undefined,
                background: isSelected
                    ? `linear-gradient(135deg, ${moment.color}20 0%, ${moment.color}10 100%)`
                    : undefined
            }}
        >
            <motion.span
                className="moment-icon"
                animate={isSelected ? {
                    scale: [1, 1.2, 1],
                } : {}}
                transition={{ duration: 0.4 }}
            >
                {moment.icon}
            </motion.span>
            <span className="moment-text">{moment.title}</span>
        </motion.button>
    )
}

const PageLoveMoments = ({ onNext }) => {
    const [selectedMoment, setSelectedMoment] = useState(null)
    const [revealedCount, setRevealedCount] = useState(0)

    const handleMomentClick = (index) => {
        setSelectedMoment(loveMoments[index])
        if (!selectedMoment || selectedMoment.title !== loveMoments[index].title) {
            setRevealedCount(prev => Math.min(prev + 1, loveMoments.length))
        }
    }

    const allRevealed = revealedCount >= 3

    return (
        <div
            className="page"
            style={{
                overflow: 'auto',
                overflowX: 'hidden',
                justifyContent: 'flex-start',
                paddingTop: '1.5rem',
                paddingBottom: '5rem',
                WebkitOverflowScrolling: 'touch',
            }}
        >
            <div className="page-overlay" />

            <motion.div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.75rem',
                    width: '100%',
                    maxWidth: '450px',
                    zIndex: 10,
                    padding: '0 1rem',
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                {/* Title */}
                <motion.h2
                    className="display-text"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    style={{ fontSize: 'clamp(1.4rem, 5vw, 2rem)', marginBottom: '0.25rem' }}
                >
                    Moments that matter
                </motion.h2>

                <motion.p
                    className="body-text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.6 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    style={{ marginBottom: '0.5rem', fontSize: '0.85rem' }}
                >
                    Tap to reveal...
                </motion.p>

                {/* Moments Grid */}
                <div className="moments-grid">
                    {loveMoments.map((moment, index) => (
                        <MomentCard
                            key={index}
                            moment={moment}
                            index={index}
                            isSelected={selectedMoment?.title === moment.title}
                            onClick={() => handleMomentClick(index)}
                        />
                    ))}
                </div>

                {/* Selected Moment Message */}
                <AnimatePresence mode="wait">
                    {selectedMoment && (
                        <motion.div
                            key={selectedMoment.title}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.3 }}
                            style={{
                                marginTop: '0.75rem',
                                padding: '1rem',
                                background: 'rgba(10, 10, 15, 0.95)',
                                borderRadius: '14px',
                                border: `1px solid ${selectedMoment.color}40`,
                                width: '100%',
                                textAlign: 'center',
                                backdropFilter: 'blur(15px)',
                                boxShadow: `0 8px 30px ${selectedMoment.color}25`,
                            }}
                        >
                            <div style={{ fontSize: '1.3rem', marginBottom: '0.4rem' }}>
                                {selectedMoment.icon}
                            </div>
                            <p
                                style={{
                                    margin: 0,
                                    fontStyle: 'italic',
                                    fontFamily: 'var(--font-display)',
                                    fontSize: 'clamp(0.9rem, 2.5vw, 1rem)',
                                    color: 'var(--color-text-soft)',
                                    lineHeight: 1.5,
                                }}
                            >
                                "{selectedMoment.message}"
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Continue Button */}
                {allRevealed && (
                    <motion.button
                        className="btn-primary"
                        onClick={onNext}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        whileTap={{ scale: 0.98 }}
                        style={{ marginTop: '0.75rem' }}
                    >
                        There's more... 💝
                    </motion.button>
                )}
            </motion.div>
        </div>
    )
}

export default PageLoveMoments
