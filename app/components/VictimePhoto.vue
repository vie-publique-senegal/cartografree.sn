<template>
  <!-- Photo Directus optimisée (webp redimensionné) servie via le proxy Nitro /api/assets -->
  <NuxtImg
    v-if="photo"
    provider="directus"
    :src="photo"
    :alt="alt"
    :sizes="sizes"
    :modifiers="{ withoutEnlargement: 'true' }"
    format="webp"
    :quality="75"
    :loading="loading"
    decoding="async"
  />
  <img v-else :src="fallback" :alt="alt" :loading="loading" decoding="async">
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  /** Identifiant du fichier Directus (photo_principale) */
  photo?: string | null
  alt?: string
  /** Image statique affichée en l'absence de photo */
  fallback?: string
  /** Tailles responsives au format Nuxt Image (ex. "xs:50vw md:256px" ; un "vw" doit toujours être préfixé) */
  sizes?: string
  loading?: 'lazy' | 'eager'
}>(), {
  photo: null,
  alt: '',
  fallback: '/anonyme.png',
  sizes: '480px',
  loading: 'lazy'
})
</script>
