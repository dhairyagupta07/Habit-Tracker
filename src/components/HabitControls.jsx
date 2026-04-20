function HabitControls({
  controls,
  onControlChange,
  categories,
  totalHabits,
  visibleHabits,
}) {
  return (
    <section className="panel">
      <div className="panel-heading-row">
        <h3>Manage Habits</h3>
        <small className="panel-kpi">
          Showing {visibleHabits} of {totalHabits}
        </small>
      </div>
      <p className="panel-subtext">Search, filter, and sort your routine list.</p>
      <div className="controls-grid">
        <input
          value={controls.searchQuery}
          onChange={(event) => onControlChange('searchQuery', event.target.value)}
          placeholder="Search habit title or description"
        />
        <select
          value={controls.category}
          onChange={(event) => onControlChange('category', event.target.value)}
        >
          <option value="All">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        <select
          value={controls.status}
          onChange={(event) => onControlChange('status', event.target.value)}
        >
          <option value="all">All status</option>
          <option value="active">Needs focus</option>
          <option value="onTrack">On track</option>
        </select>
        <select
          value={controls.sortBy}
          onChange={(event) => onControlChange('sortBy', event.target.value)}
        >
          <option value="newest">Newest first</option>
          <option value="streak">Highest streak</option>
          <option value="completion">Most completions</option>
          <option value="title">Title A-Z</option>
        </select>
      </div>
    </section>
  )
}

export default HabitControls
