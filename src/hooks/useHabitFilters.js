import { useMemo } from 'react'
import { getLocalDateString } from '../utils/dateUtils'

const toDateValue = (dateString) => new Date(dateString).getTime()

const calculateStreak = (completionDates) => {
  if (!completionDates.length) {
    return 0
  }

  const uniqueDates = [...new Set(completionDates)].sort()
  let streak = 0
  let cursor = new Date()
  cursor.setHours(0, 0, 0, 0)

  for (let index = 0; index < 365; index += 1) {
    const day = getLocalDateString(cursor)
    if (uniqueDates.includes(day)) {
      streak += 1
      cursor.setDate(cursor.getDate() - 1)
      continue
    }

    if (index === 0) {
      cursor.setDate(cursor.getDate() - 1)
      continue
    }

    break
  }

  return streak
}

export function useHabitFilters(habits, controls) {
  return useMemo(() => {
    const query = controls.searchQuery.trim().toLowerCase()

    let filteredHabits = habits.filter((habit) => {
      const matchesQuery =
        !query ||
        habit.title.toLowerCase().includes(query) ||
        habit.description.toLowerCase().includes(query)
      const matchesCategory =
        controls.category === 'All' || habit.category === controls.category
      const completionCount = habit.completionDates.length
      const matchesStatus =
        controls.status === 'all' ||
        (controls.status === 'active' && completionCount < habit.targetPerWeek) ||
        (controls.status === 'onTrack' && completionCount >= habit.targetPerWeek)

      return matchesQuery && matchesCategory && matchesStatus
    })

    filteredHabits = [...filteredHabits].sort((a, b) => {
      if (controls.sortBy === 'streak') {
        return calculateStreak(b.completionDates) - calculateStreak(a.completionDates)
      }

      if (controls.sortBy === 'completion') {
        return b.completionDates.length - a.completionDates.length
      }

      if (controls.sortBy === 'title') {
        return a.title.localeCompare(b.title)
      }

      return toDateValue(b.createdAt) - toDateValue(a.createdAt)
    })

    return filteredHabits
  }, [habits, controls])
}

export { calculateStreak }
