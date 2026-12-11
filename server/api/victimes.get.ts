// Liste des victimes publiées (proxy Directus côté serveur)
export default defineEventHandler(event =>
  fetchDirectusItems('cartografree_victimes', {
    sort: 'ordre',
    'filter[status]': 'published',
    limit: 200,
    fields: '*,temoignages.*'
  }, event)
)
