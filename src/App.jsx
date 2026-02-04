import { useState, createContext, useContext, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import NameInputScreen from './components/NameInputScreen'
import CinematicExperience from './components/CinematicExperience'
import './index.css'

// Context for sharing names across components
export const NamesContext = createContext(null)

function App() {
  const [recipientName, setRecipientName] = useState('')
  const [showExperience, setShowExperience] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  const handleNameSubmit = useCallback((name) => {
    setIsTransitioning(true)
    setRecipientName(name)
    setTimeout(() => {
      setShowExperience(true)
      setIsTransitioning(false)
    }, 800)
  }, [])

  return (
    <NamesContext.Provider value={{ recipientName }}>
      <AnimatePresence mode="wait">
        {!showExperience ? (
          <NameInputScreen
            key="name-input"
            onSubmit={handleNameSubmit}
            isTransitioning={isTransitioning}
          />
        ) : (
          <CinematicExperience key="experience" />
        )}
      </AnimatePresence>
    </NamesContext.Provider>
  )
}

export default App
