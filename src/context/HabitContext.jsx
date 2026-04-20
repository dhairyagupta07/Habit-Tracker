import { useCallback, useMemo, useState } from 'react'
import {
  createHabit,
  getHabits,
  removeHabit,
  updateHabit,
} from '../services/habitService'
import { HabitContext } from './habitContext'
import { getLocalDateString } from '../utils/dateUtils'

const todayISO = () => getLocalDateString()

export function HabitProvider({ children }) {
  const [habits, setHabits] = useState([])
  const [loadingHabits, setLoadingHabits] = useState(false)
  const [habitError, setHabitError] = useState('')

  const loadHabits = useCallback(async (userId) => {
    setLoadingHabits(true)
    setHabitError('')
    try {
      const habitList = await getHabits(userId)
      setHabits(habitList)
    } catch (error) {
      setHabitError(error.message || 'Failed to fetch habits.')
    } finally {
      setLoadingHabits(false)
    }
  }, [])

  const addHabit = useCallback(async (userId, habitPayload) => {
    const createdHabit = await createHabit(userId, habitPayload)
    setHabits((currentHabits) => [createdHabit, ...currentHabits])
  }, [])

  const editHabit = useCallback(async (userId, habitId, patch) => {
    await updateHabit(userId, habitId, patch)
    setHabits((currentHabits) =>
      currentHabits.map((habit) =>
        habit.id === habitId ? { ...habit, ...patch } : habit,
      ),
    )
  }, [])

  const deleteHabit = useCallback(async (userId, habitId) => {
    await removeHabit(userId, habitId)
    setHabits((currentHabits) => currentHabits.filter((h) => h.id !== habitId))
  }, [])

  const toggleTodayCompletion = useCallback(
    async (userId, habit) => {
      const today = todayISO()
      const hasDoneToday = habit.completionDates.includes(today)

      const completionDates = hasDoneToday
        ? habit.completionDates.filter((date) => date !== today)
        : [...habit.completionDates, today]

      await editHabit(userId, habit.id, { completionDates })
    },
    [editHabit],
  )

  const value = useMemo(
    () => ({
      habits,
      loadingHabits,
      habitError,
      loadHabits,
      addHabit,
      editHabit,
      deleteHabit,
      toggleTodayCompletion,
    }),
    [
      habits,
      loadingHabits,
      habitError,
      loadHabits,
      addHabit,
      editHabit,
      deleteHabit,
      toggleTodayCompletion,
    ],
  )

  return <HabitContext.Provider value={value}>{children}</HabitContext.Provider>
}
