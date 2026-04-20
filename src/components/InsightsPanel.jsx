function InsightsPanel({ insights }) {
  return (
    <section className="panel">
      <h3>Insights</h3>
      <p className="panel-subtext">A quick snapshot of your consistency this week.</p>
      <div className="insight-grid">
        <article className="insight-card">
          <h4>Total Habits</h4>
          <p>{insights.totalHabits}</p>
        </article>
        <article className="insight-card">
          <h4>Completed Today</h4>
          <p>{insights.completedToday}</p>
        </article>
        <article className="insight-card">
          <h4>This Week Completions</h4>
          <p>{insights.totalCompletionsThisWeek}</p>
        </article>
        <article className="insight-card">
          <h4>Top Performer</h4>
          <p>{insights.bestHabitTitle}</p>
          <small>{insights.bestHabitRate}% target achieved</small>
        </article>
        <article className="insight-card">
          <h4>Avg Weekly Completion</h4>
          <p>{insights.averageWeeklyCompletion}</p>
          <small>completions per habit</small>
        </article>
        <article className="insight-card">
          <h4>Best Streak</h4>
          <p>{insights.bestStreak}</p>
          <small>consecutive days</small>
        </article>
      </div>
    </section>
  )
}

export default InsightsPanel
