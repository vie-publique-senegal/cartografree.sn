// Proxy des fichiers Directus (photos) : le navigateur ne voit que /api/assets/:id
const ID_PATTERN = /^[\w-]{1,64}$/

// Paramètres de transformation Directus autorisés à transiter
const ALLOWED_QUERY = ['width', 'height', 'fit', 'quality', 'format', 'withoutEnlargement', 'key', 'download']

// En-têtes de réponse Directus relayés au client
const FORWARDED_HEADERS = ['content-type', 'content-length', 'etag', 'last-modified', 'content-disposition']

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id') || ''
  if (!ID_PATTERN.test(id)) {
    throw createError({ statusCode: 400, statusMessage: 'Identifiant de fichier invalide' })
  }

  const { url, token } = getDirectusConfig(event)

  const incoming = getQuery(event)
  const params = new URLSearchParams()
  for (const key of ALLOWED_QUERY) {
    const value = incoming[key]
    if (typeof value === 'string' && value) params.set(key, value)
  }
  const target = `${url}/assets/${id}${params.size ? `?${params}` : ''}`

  const headers: Record<string, string> = directusHeaders(token)
  const ifNoneMatch = getRequestHeader(event, 'if-none-match')
  if (ifNoneMatch) headers['If-None-Match'] = ifNoneMatch

  let response: Response
  try {
    response = await fetch(target, { headers })
  } catch (error: any) {
    console.error(`[directus] Échec de récupération du fichier ${id} :`, error?.message ?? error)
    throw createError({ statusCode: 502, statusMessage: 'Fichier indisponible' })
  }

  if (response.status === 304) {
    setResponseStatus(event, 304)
    return null
  }

  if (!response.ok || !response.body) {
    const statusCode = response.status === 403 || response.status === 404 ? 404 : 502
    throw createError({ statusCode, statusMessage: 'Fichier introuvable' })
  }

  for (const name of FORWARDED_HEADERS) {
    const value = response.headers.get(name)
    if (value) setResponseHeader(event, name, value)
  }
  setResponseHeader(event, 'cache-control', 'public, max-age=86400, stale-while-revalidate=604800')

  return sendStream(event, response.body)
})
