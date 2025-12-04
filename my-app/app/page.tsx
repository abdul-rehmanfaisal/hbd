"use client"

import { useState, useEffect, useMemo } from "react"
import { AnimatePresence } from "motion/react"
import Loader from "./components/Loader"
import Countdown from "./components/Countdown"
import Celebration from "./components/Celebration"
import HappyBirthday from "./components/HappyBirthday"
// import PhotoGallery from "./components/PhotoGallery"
import Letter from "./components/Letter"

const BIRTHDAY_DATE = new Date("2025-12-4")

export default function BirthdayApp() {
  const [currentScreen, setCurrentScreen] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [isBirthdayOver, setIsBirthdayOver] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 4000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    setIsBirthdayOver(new Date().getTime() >= BIRTHDAY_DATE.getTime())
  }, [])

  const screens = useMemo(() => [
    !isBirthdayOver
      ? <Countdown key="countdown" onComplete={() => setIsBirthdayOver(true)} birthdayDate={BIRTHDAY_DATE} />
      : <Celebration key="celebration" onNext={() => setCurrentScreen(1)} />,
    <HappyBirthday key="happy" onNext={() => setCurrentScreen(2)} />,
    // <PhotoGallery key="gallery" onNext={() => setCurrentScreen(3)} />,
    <Letter key="letter" />,
  ], [isBirthdayOver])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-950/30 via-black to-purple-950/30 overflow-hidden relative">
      <AnimatePresence mode="wait">
        {isLoading ? <Loader key="loader" /> : (
          <AnimatePresence mode="wait">{screens[currentScreen]}</AnimatePresence>
        )}
      </AnimatePresence>
    </div>
  )
}
