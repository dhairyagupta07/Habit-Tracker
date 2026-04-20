import { useMemo } from 'react'
import { calculateStreak } from './useHabitFilters'
import { getLocalDateString } from '../utils/dateUtils'

const daysAgo = (days) => {
  const date = new Date()
  date.setDate(date.getDate() - days)
  return getLocalDateString(date)
}

export function useInsights(habits) {
  return useMemo(() => {
    const today = getLocalDateString()
    const weekStart = daysAgo(6)

    let totalCompletionsThisWeek = 0
    let completedToday = 0
    let bestHabit = null
    let bestStreak = 0

    habits.forEach((habit) => {
      const weeklyCompletions = habit.completionDates.filter(
        (date) => date >= weekStart && date <= today,
      ).length

      totalCompletionsThisWeek += weeklyCompletions

      if (habit.completionDates.includes(today)) {
        completedToday += 1
      }

      const completionRate = Math.round(
        (weeklyCompletions / Math.max(habit.targetPerWeek, 1)) * 100,
      )

      if (!bestHabit || completionRate > bestHabit.completionRate) {
        bestHabit = { title: habit.title, completionRate }
      }

      bestStreak = Math.max(bestStreak, calculateStreak(habit.completionDates))
    })

    const averageWeeklyCompletion = habits.length
      ? Math.round(totalCompletionsThisWeek / habits.length)
      : 0

    return {
      totalHabits: habits.length,
      completedToday,
      totalCompletionsThisWeek,
      bestHabitTitle: bestHabit?.title || 'No data yet',
      bestHabitRate: bestHabit?.completionRate || 0,
      averageWeeklyCompletion,
      bestStreak,
    }
  }, [habits])
}
