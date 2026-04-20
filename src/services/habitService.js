import { assertSupabaseConfigured } from './supabase'

export const getHabits = async (userId) => {
  const client = assertSupabaseConfigured()
  const { data, error } = await client
    .from('habits')
    .select(
      'id, title, description, category, target_per_week, completion_dates, created_at',
    )
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    throw error
  }

  return (data || []).map((habit) => ({
    id: habit.id,
    title: habit.title,
    description: habit.description,
    category: habit.category,
    targetPerWeek: habit.target_per_week,
    completionDates: habit.completion_dates || [],
    createdAt: habit.created_at,
  }))
}

export const createHabit = async (userId, habitPayload) => {
  const client = assertSupabaseConfigured()
  const newHabit = {
    user_id: userId,
    title: habitPayload.title,
    description: habitPayload.description,
    category: habitPayload.category,
    target_per_week: Number(habitPayload.targetPerWeek) || 1,
    completion_dates: [],
  }

  const { data, error } = await client
    .from('habits')
    .insert(newHabit)
    .select(
      'id, title, description, category, target_per_week, completion_dates, created_at',
    )
    .single()

  if (error) {
    throw error
  }

  return {
    id: data.id,
    title: data.title,
    description: data.description,
    category: data.category,
    targetPerWeek: data.target_per_week,
    completionDates: data.completion_dates || [],
    createdAt: data.created_at,
  }
}

export const updateHabit = async (userId, habitId, patch) => {
  const client = assertSupabaseConfigured()
  const translatedPatch = {
    ...(patch.title !== undefined ? { title: patch.title } : {}),
    ...(patch.description !== undefined ? { description: patch.description } : {}),
    ...(patch.category !== undefined ? { category: patch.category } : {}),
    ...(patch.targetPerWeek !== undefined
      ? { target_per_week: Number(patch.targetPerWeek) || 1 }
      : {}),
    ...(patch.completionDates !== undefined
      ? { completion_dates: patch.completionDates }
      : {}),
  }

  const { error } = await client
    .from('habits')
    .update(translatedPatch)
    .eq('id', habitId)
    .eq('user_id', userId)

  if (error) {
    throw error
  }
}

export const removeHabit = async (userId, habitId) => {
  const client = assertSupabaseConfigured()
  const { error } = await client
    .from('habits')
    .delete()
    .eq('id', habitId)
    .eq('user_id', userId)

  if (error) {
    throw error
  }
}
