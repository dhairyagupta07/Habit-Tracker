import { useEffect, useRef, useState } from 'react'

const initialState = {
  title: '',
  description: '',
  category: 'Health',
  targetPerWeek: 4,
}

function HabitForm({ onSubmit }) {
  const [habitData, setHabitData] = useState(initialState)
  const titleRef = useRef(null)

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setHabitData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onSubmit(habitData)
    setHabitData(initialState)
    titleRef.current?.focus()
  }

  return (
    <section className="panel">
      <h3>Add New Habit</h3>
      <p className="panel-subtext">Create focused habits and track daily completion.</p>
      <form className="habit-form" onSubmit={handleSubmit}>
        <input
          ref={titleRef}
          name="title"
          placeholder="Habit title"
          value={habitData.title}
          onChange={handleChange}
          required
        />
        <input
          name="description"
          placeholder="Why this habit matters"
          value={habitData.description}
          onChange={handleChange}
          required
        />
        <select name="category" value={habitData.category} onChange={handleChange}>
          <option>Health</option>
          <option>Productivity</option>
          <option>Learning</option>
          <option>Mental Wellness</option>
        </select>
        <input
          type="number"
          min={1}
          max={7}
          name="targetPerWeek"
          value={habitData.targetPerWeek}
          onChange={handleChange}
        />
        <button type="submit">Create Habit</button>
      </form>
    </section>
  )
}

export default HabitForm
