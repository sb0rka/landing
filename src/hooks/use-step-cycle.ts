import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"

export function useStepCycle(
  steps: number,
  intervalMs: number,
  onLoop?: () => void,
) {
  const [step, setStep] = useState(0)
  const reduceMotion = useReducedMotion()
  const prevStep = useRef(0)

  useEffect(() => {
    if (reduceMotion) return

    const id = setInterval(
      () => setStep((step) => (step + 1) % steps),
      intervalMs,
    )

    return () => clearInterval(id)
  }, [steps, intervalMs, reduceMotion])

  useEffect(() => {
    if (prevStep.current === steps - 1 && step === 0) onLoop?.()

    prevStep.current = step
  }, [step, steps, onLoop])

  return step
}
