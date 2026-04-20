import { useEffect, useState } from 'react'
import HabitForm from '../components/HabitForm'
import HabitList from '../components/HabitList'
import InsightsPanel from '../components/InsightsPanel'
import HabitControls from '../components/HabitControls'
import WeeklyProgress from '../components/WeeklyProgress'
import EditHabitModal from '../components/EditHabitModal'
import { useAuth } from '../hooks/useAuth'
import { useHabits } from '../hooks/useHabits'
import { useInsights } from '../hooks/useInsights'
import { useHabitFilters } from '../hooks/useHabitFilters'

function DashboardPage() {
  const { user } = useAuth()
  const {
    habits,
    loadingHabits,
    habitError,
    loadHabits,
    addHabit,
    editHabit,
    deleteHabit,
    toggleTodayCompletion,
  } = useHabits()
  const [editingHabit, setEditingHabit] = useState(null)
  const [controls, setControls] = useState({
    searchQuery: '',
    category: 'All',
    status: 'all',
    sortBy: 'newest',
  })
  const [actionError, setActionError] = useState('')
  const insights = useInsights(habits)
  const filteredHabits = useHabitFilters(habits, controls)
  const categories = [...new Set(habits.map((habit) => habit.category))]

  useEffect(() => {
    if (user?.id) {
      loadHabits(user.id)
    }
  }, [user, loadHabits])

  const handleCreateHabit = async (habitPayload) => {
    setActionError('')
    try {
      await addHabit(user.id, habitPayload)
    } catch (error) {
      setActionError(error.message || 'Could not create habit.')
    }
  }

  const handleDeleteHabit = async (habitId) => {
    setActionError('')
    try {
      await deleteHabit(user.id, habitId)
    } catch (error) {
      setActionError(error.message || 'Could not delete habit.')
    }
  }

  const handleToggleHabit = async (habit) => {
    setActionError('')
    try {
      await toggleTodayCompletion(user.id, habit)
    } catch (error) {
      setActionError(error.message || 'Could not update habit.')
    }
  }

  const handleEditHabit = async (patch) => {
    if (!editingHabit) {
      return
    }

    setActionError('')
    try {
      await editHabit(user.id, editingHabit.id, patch)
      setEditingHabit(null)
    } catch (error) {
      setActionError(error.message || 'Could not edit habit.')
    }
  }

  const handleControlChange = (key, value) => {
    setControls((current) => ({ ...current, [key]: value }))
  }

  if (loadingHabits) {
    return <p className="centered-status">Loading habits...</p>
  }

  return (
    <div className="dashboard-grid">
      <HabitForm onSubmit={handleCreateHabit} />
      <InsightsPanel insights={insights} />
      <WeeklyProgress habits={habits} />
      <HabitControls
        controls={controls}
        onControlChange={handleControlChange}
        categories={categories}
        totalHabits={habits.length}
        visibleHabits={filteredHabits.length}
      />
      {habitError ? <p className="error-text">{habitError}</p> : null}
      {actionError ? <p className="error-text">{actionError}</p> : null}
      <HabitList
        habits={filteredHabits}
        onToggle={handleToggleHabit}
        onDelete={handleDeleteHabit}
        onEdit={setEditingHabit}
      />
      <EditHabitModal
        key={editingHabit?.id || 'edit-modal'}
        habit={editingHabit}
        open={Boolean(editingHabit)}
        onClose={() => setEditingHabit(null)}
        onSave={handleEditHabit}
      />
    </div>
  )
}

export default DashboardPage
