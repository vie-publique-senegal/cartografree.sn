<template>
  <NuxtLayout>
    <section class="min-h-[70vh] flex items-center justify-center py-12">
      <div class="w-full max-w-xl text-center bg-gradient-to-br from-neutral-950 to-black rounded-2xl p-6 md:p-10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/[0.05]">
        <p class="text-7xl md:text-8xl font-bold tracking-tight text-white">{{ statusCode }}</p>
        <div class="flag-bar mx-auto mt-4 mb-6 h-1 w-24 rounded-full"></div>

        <h1 class="text-xl md:text-2xl font-semibold text-white mb-3">{{ contenu.titre }}</h1>
        <p class="text-neutral-400 text-sm md:text-base mb-8">{{ contenu.message }}</p>

        <div class="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            type="button"
            class="px-5 py-2.5 rounded-xl bg-white text-black text-sm font-medium hover:bg-neutral-200 transition-colors"
            @click="retourAccueil"
          >
            Retour à l'accueil
          </button>
          <button
            v-if="!estIntrouvable"
            type="button"
            class="px-5 py-2.5 rounded-xl bg-white/5 text-white text-sm font-medium border border-white/10 hover:bg-white/10 transition-colors"
            @click="reessayer"
          >
            Réessayer
          </button>
          <NuxtLink
            v-else
            to="/victimes"
            class="px-5 py-2.5 rounded-xl bg-white/5 text-white text-sm font-medium border border-white/10 hover:bg-white/10 transition-colors"
            @click="clearError()"
          >
            Voir les victimes
          </NuxtLink>
        </div>

        <!-- Détails techniques, uniquement en développement -->
        <details v-if="isDev && (error?.message || error?.stack)" class="mt-10 text-left">
          <summary class="cursor-pointer text-xs text-neutral-500 hover:text-neutral-300">Détails techniques (dev)</summary>
          <pre class="mt-3 p-4 rounded-xl bg-white/5 text-xs text-red-300 whitespace-pre-wrap break-words overflow-auto max-h-80">{{ error?.message }}{{ error?.stack ? '\n\n' + stackTexte : '' }}</pre>
        </details>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{ error: NuxtError }>()

const isDev = import.meta.dev

const statusCode = computed(() => props.error?.statusCode || 500)
const estIntrouvable = computed(() => statusCode.value === 404)

const contenu = computed(() => {
  if (estIntrouvable.value) {
    return {
      titre: 'Page introuvable',
      message: "La page que vous recherchez n'existe pas ou a été déplacée."
    }
  }
  if (statusCode.value >= 500) {
    return {
      titre: 'Une erreur est survenue',
      message: 'Un problème technique empêche l\'affichage de cette page. Veuillez réessayer dans quelques instants.'
    }
  }
  return {
    titre: 'Une erreur est survenue',
    message: props.error?.statusMessage || 'Impossible d\'afficher cette page.'
  }
})

// La stack arrive en HTML (dev) : on la convertit en texte brut
const stackTexte = computed(() =>
  (props.error?.stack || '').replace(/<[^>]*>/g, '').replace(/&gt;/g, '>').replace(/&lt;/g, '<')
)

useHead({
  title: `${statusCode.value} - ${contenu.value.titre}`,
  meta: [{ name: 'robots', content: 'noindex' }]
})

const retourAccueil = () => clearError({ redirect: '/' })
const reessayer = () => {
  if (import.meta.client) window.location.reload()
}
</script>

<style scoped>
.flag-bar {
  background: linear-gradient(90deg, green 33%, #ff0 33% 67%, red 67%);
}
</style>
