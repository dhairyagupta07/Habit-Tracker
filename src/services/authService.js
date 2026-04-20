import { assertSupabaseConfigured, supabase } from './supabase'

export const subscribeToAuthChanges = (callback) => {
  if (!supabase) {
    callback(null)
    return () => {}
  }

  supabase.auth.getUser().then(({ data }) => {
    callback(data.user ?? null)
  })

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((_event, session) => {
    callback(session?.user ?? null)
  })

  return () => subscription.unsubscribe()
}

export const signupWithEmail = async (email, password) => {
  const client = assertSupabaseConfigured()
  const { data, error } = await client.auth.signUp({
    email,
    password,
  })

  if (error) {
    throw error
  }

  return data.user
}

export const loginWithEmail = async (email, password) => {
  const client = assertSupabaseConfigured()
  const { data, error } = await client.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw error
  }

  return data.user
}

export const logoutUser = async () => {
  const client = assertSupabaseConfigured()
  const { error } = await client.auth.signOut()
  if (error) {
    throw error
  }
}
