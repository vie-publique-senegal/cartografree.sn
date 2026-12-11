import victimesData from '~/assets/data/cartografree_victimes.json'

interface VictimeSitemap {
  prenom_nom: string
  date_updated?: string | null
  date_created?: string | null
}

// Doit rester identique au slugify utilisé dans pages/victimes/index.vue
const slugify = (text: string) =>
  text
    .toString()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/[^\w-]+/g, '')
    .replace(/--+/g, '-')

// Source dynamique du sitemap : une URL par fiche victime publiée
export default defineSitemapEventHandler(async () => {
  const config = useRuntimeConfig()
  let victimes: VictimeSitemap[] = []

  if (config.public.useLocalData) {
    victimes = (victimesData as { data: VictimeSitemap[] }).data
  } else {
    try {
      const response = await $fetch<{ data: VictimeSitemap[] }>(
        `${config.public.apiBase}/items/cartografree_victimes`,
        {
          query: {
            'filter[status]': 'published',
            sort: 'ordre',
            limit: -1,
            fields: 'prenom_nom,date_updated,date_created'
          },
          headers: { Authorization: `Bearer ${config.public.apiToken}` }
        }
      )
      victimes = response.data ?? []
    } catch (error) {
      console.error('[sitemap] Erreur lors de la récupération des victimes :', error)
      return []
    }
  }

  return victimes
    .filter(v => v.prenom_nom)
    .map(v => ({
      loc: `/victimes/${slugify(v.prenom_nom)}`,
      lastmod: v.date_updated || v.date_created || undefined,
      changefreq: 'monthly' as const,
      priority: 0.8 as const
    }))
})
