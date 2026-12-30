import { createContext, useContext } from 'react'
export const MotionOn = createContext(true)
export const useMotionOn = () => useContext(MotionOn)
