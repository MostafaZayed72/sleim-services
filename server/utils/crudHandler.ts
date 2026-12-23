import crypto from 'node:crypto'
import type { H3Event } from 'h3'
import { requireAdmin } from './auth'
import { requireSupabaseAdmin } from './supabase'

export interface CrudConfig {
  table: 'services' | 'gallery' | 'testimonials' | 'articles'
  orderBy: string
  ascending?: boolean
  mapInput: (body: Record<string, any>, isCreate: boolean) => Record<string, any>
}

export function createCollectionGetHandler(cfg: CrudConfig) {
  return defineEventHandler(async (event: H3Event) => {
    requireAdmin(event)
    const supabase = requireSupabaseAdmin()
    const { data, error } = await supabase
      .from(cfg.table)
      .select('*')
      .order(cfg.orderBy, { ascending: cfg.ascending ?? true })

    if (error) {
      throw createError({ statusCode: 500, statusMessage: error.message })
    }
    return data || []
  })
}

export function createCollectionPostHandler(cfg: CrudConfig) {
  return defineEventHandler(async (event: H3Event) => {
    requireAdmin(event)
    const supabase = requireSupabaseAdmin()
    const body = (await readBody<Record<string, any>>(event)) || {}
    const payload = cfg.mapInput(body, true)

    if (!payload.id) {
      payload.id = crypto.randomUUID().slice(0, 8)
    }

    const { data, error } = await supabase
      .from(cfg.table)
      .insert(payload)
      .select()
      .single()

    if (error) {
      throw createError({ statusCode: 400, statusMessage: error.message })
    }
    return data
  })
}

export function createItemPutHandler(cfg: CrudConfig) {
  return defineEventHandler(async (event: H3Event) => {
    requireAdmin(event)
    const supabase = requireSupabaseAdmin()
    const id = getRouterParam(event, 'id')
    if (!id) {
      throw createError({ statusCode: 400, statusMessage: 'معرّف العنصر مطلوب' })
    }

    const body = (await readBody<Record<string, any>>(event)) || {}
    const payload = cfg.mapInput(body, false)
    delete payload.id

    const { data, error } = await supabase
      .from(cfg.table)
      .update(payload)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      throw createError({ statusCode: 400, statusMessage: error.message })
    }
    return data
  })
}

export function createItemDeleteHandler(cfg: Pick<CrudConfig, 'table'>) {
  return defineEventHandler(async (event: H3Event) => {
    requireAdmin(event)
    const supabase = requireSupabaseAdmin()
    const id = getRouterParam(event, 'id')
    if (!id) {
      throw createError({ statusCode: 400, statusMessage: 'معرّف العنصر مطلوب' })
    }

    const { error } = await supabase.from(cfg.table).delete().eq('id', id)
    if (error) {
      throw createError({ statusCode: 400, statusMessage: error.message })
    }
    return { ok: true, id }
  })
}
