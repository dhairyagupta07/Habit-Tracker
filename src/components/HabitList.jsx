import { calculateStreak } from '../hooks/useHabitFilters'
import { getLocalDateString } from '../utils/dateUtils'

function HabitList({ habits, onToggle, onDelete, onEdit }) {
  if (!habits.length) {
    return (
      <section className="panel">
        <h3>Your Habits</h3>
        <p>No habits yet. Add one to start tracking progress.</p>
      </section>
    )
  }

  const today = getLocalDateString()
  const weekStartDate = new Date()
  weekStartDate.setDate(weekStartDate.getDate() - 6)
  const weekStart = getLocalDateString(weekStartDate)

  return (
    <section className="panel">
      <h3>Your Habits</h3>
      <ul className="habit-list">
        {habits.map((habit) => {
          const isDoneToday = habit.completionDates.includes(today)
          const streak = calculateStreak(habit.completionDates)
          const weeklyCompletions = habit.completionDates.filter(
            (date) => date >= weekStart && date <= today,
          ).length
          const progress = Math.min(
            100,
            Math.round((weeklyCompletions / Math.max(habit.targetPerWeek, 1)) * 100),
          )

          return (
            <li key={habit.id} className="habit-item">
              <div className="habit-item-content">
                <h4>{habit.title}</h4>
                <p>{habit.description}</p>
                <small className="habit-meta">
                  <span className="pill">{habit.category}</span>
                  <span>{habit.targetPerWeek}x weekly target</span>
                  <span>{streak} day streak</span>
                </small>
                <div className="habit-progress">
                  <div className="habit-progress-track">
                    <div
                      className="habit-progress-fill"
                      style={{ width: `${Math.max(progress, 5)}%` }}
                    />
                  </div>
                  <small>{progress}% of target</small>
                </div>
              </div>
              <div className="habit-actions">
                <button onClick={() => onToggle(habit)}>
                  {isDoneToday ? 'Undo Today' : 'Mark Done Today'}
                </button>
                <button className="button-secondary" onClick={() => onEdit(habit)}>
                  Edit
                </button>
                <button className="button-danger" onClick={() => onDelete(habit.id)}>
                  Delete
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default HabitList
