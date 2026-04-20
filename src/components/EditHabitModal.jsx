import { useState } from 'react'

function EditHabitModal({ habit, open, onClose, onSave }) {
  const [formData, setFormData] = useState(
    () =>
      habit ?? {
        title: '',
        description: '',
        category: 'Health',
        targetPerWeek: 1,
      },
  )

  if (!open || !habit) {
    return null
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    await onSave({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      targetPerWeek: Number(formData.targetPerWeek) || 1,
    })
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(event) => event.stopPropagation()}>
        <h3>Edit Habit</h3>
        <form className="modal-form" onSubmit={handleSubmit}>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
          <input
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
          <select name="category" value={formData.category} onChange={handleChange}>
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
            value={formData.targetPerWeek}
            onChange={handleChange}
            required
          />
          <div className="modal-actions">
            <button type="button" className="button-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditHabitModal
