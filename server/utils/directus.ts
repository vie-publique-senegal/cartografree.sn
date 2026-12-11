import type { H3Event } from 'h3'

/**
 * Accès à Directus réservé au serveur Nitro.
 * L'URL et le token ne sont jamais exposés au navigateur :
 * ils proviennent de la partie privée du runtimeConfig.
 */
export function getDirectusConfig(event?: H3Event) {
  const config = useRuntimeConfig(event)
  const url = String(config.directusUrl || '').replace(/\/+$/, '')
  const token = String(config.directusToken || '')

  if (!url) {
    throw createError({ statusCode: 500, statusMessage: 'Configuration serveur incomplète' })
  }

  return { url, token }
}

export function directusHeaders(token: string): Record<string, string> {
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/** Lecture d'items d'une collection Directus (réponse brute `{ data: [...] }`). */
export async function fetchDirectusItems<T = unknown>(
  collection: string,
  query: Record<string, string | number>,
  event?: H3Event
): Promise<{ data: T[] }> {
  const { url, token } = getDirectusConfig(event)

  try {
    return await $fetch<{ data: T[] }>(`${url}/items/${collection}`, {
      query,
      headers: directusHeaders(token)
    })
  } catch (error: any) {
    // On journalise côté serveur sans renvoyer de détail (URL, token) au client
    console.error(`[directus] Échec de lecture de "${collection}" :`, error?.statusCode ?? '', error?.message ?? error)
    throw createError({ statusCode: 502, statusMessage: 'Erreur lors de la récupération des données' })
  }
}
