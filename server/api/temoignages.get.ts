// Liste des témoignages (proxy Directus côté serveur)
export default defineEventHandler(event =>
  fetchDirectusItems('cartografree_temoignages', {
    sort: '-date_publication'
  }, event)
)
