import { useCallback, useEffect, useState } from 'react'
import { supabase, supabaseConfigured } from '../lib/supabaseClient.js'

export function useSupabaseTable(table, orderColumn = 'id', ascending = true) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(Boolean(supabaseConfigured))
  const [error, setError] = useState('')

  const loadRows = useCallback(async () => {
    if (!supabaseConfigured) return

    setLoading(true)
    setError('')

    const { data, error: queryError } = await supabase
      .from(table)
      .select('*')
      .order(orderColumn, { ascending })

    if (queryError) {
      setError(queryError.message)
      setRows([])
    } else {
      setRows(data ?? [])
    }

    setLoading(false)
  }, [ascending, orderColumn, table])

  useEffect(() => {
    loadRows()
  }, [loadRows])

  const insert = async (payload) => {
    setError('')
    const { data, error: insertError } = await supabase.from(table).insert(payload).select().single()

    if (insertError) {
      setError(insertError.message)
      return null
    }

    await loadRows()
    return data
  }

  const update = async (id, payload) => {
    setError('')
    const { data, error: updateError } = await supabase.from(table).update(payload).eq('id', id).select().single()

    if (updateError) {
      setError(updateError.message)
      return null
    }

    await loadRows()
    return data
  }

  const remove = async (id) => {
    setError('')
    const { error: deleteError } = await supabase.from(table).delete().eq('id', id)

    if (deleteError) {
      setError(deleteError.message)
      return false
    }

    await loadRows()
    return true
  }

  return { rows, loading, error, insert, update, remove, refresh: loadRows }
}
