import { getLocalDateString } from '../utils/dateUtils'

const getRecentDays = () => {
  const days = []
  const now = new Date()
  now.setHours(0, 0, 0, 0)

  for (let index = 6; index >= 0; index -= 1) {
    const date = new Date(now)
    date.setDate(now.getDate() - index)
    days.push({
      key: getLocalDateString(date),
      label: date.toLocaleDateString(undefined, { weekday: 'short' }),
    })
  }

  return days
}

function WeeklyProgress({ habits }) {
  const weekDays = getRecentDays()
  const maxCompletionsPerDay = Math.max(habits.length, 1)

  const chartData = weekDays.map((day) => {
    const completions = habits.filter((habit) =>
      habit.completionDates.includes(day.key),
    ).length

    return {
      ...day,
      completions,
      percent: Math.round((completions / maxCompletionsPerDay) * 100),
    }
  })

  return (
    <section className="panel">
      <h3>Weekly Progress</h3>
      <p className="panel-subtext">How many habits you completed each day.</p>
      <div className="weekly-grid">
        {chartData.map((entry) => (
          <article key={entry.key} className="weekly-bar-card">
            <div className="weekly-bar-track">
              <div
                className="weekly-bar-fill"
                style={{ height: `${Math.max(entry.percent, 8)}%` }}
              />
            </div>
            <strong>{entry.completions}</strong>
            <small>{entry.label}</small>
          </article>
        ))}
      </div>
    </section>
  )
}

export default WeeklyProgress
