import { useContext } from 'react'
import { HabitContext } from '../context/habitContext'

export function useHabits() {
  const habitValue = useContext(HabitContext)

  if (!habitValue) {
    throw new Error('useHabits must be used inside HabitProvider.')
  }

  return habitValue
}
