<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'

type OS = 'macos-arm' | 'macos-intel' | 'windows' | 'linux' | 'unknown'

interface Downloads {
  macosArm?: string
  macosIntel?: string
  windows?: string
  linux?: string
  homebrew?: string
}

const props = defineProps<{ downloads?: Downloads }>()

const detectedOS = ref<OS>('unknown')

function detectOS(): OS {
  const ua = navigator.userAgent.toLowerCase()
  const platform = (navigator as { userAgentData?: { platform?: string } }).userAgentData?.platform?.toLowerCase()
    ?? navigator.platform?.toLowerCase()
    ?? ''

  if (platform.includes('mac') || ua.includes('macintosh')) {
    // Apple Silicon detection via WebGL renderer or fallback
    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') as WebGLRenderingContext | null
      if (gl) {
        const ext = gl.getExtension('WEBGL_debug_renderer_info')
        if (ext) {
          const renderer = gl.getParameter(ext.UNMASKED_RENDERER_WEBGL).toLowerCase()
          if (renderer.includes('apple m') || renderer.includes('apple gpu')) {
            return 'macos-arm'
          }
        }
      }
    } catch {
      // fallback
    }
    return 'macos-arm' // Default to ARM since most modern Macs are Apple Silicon
  }

  if (platform.includes('win') || ua.includes('windows')) return 'windows'
  if (platform.includes('linux') || ua.includes('linux')) return 'linux'

  return 'unknown'
}

onMounted(() => {
  detectedOS.value = detectOS()
})

const hasDownloads = computed(() =>
  props.downloads && Object.values(props.downloads).some(Boolean)
)

interface DownloadOption {
  os: OS
  label: string
  icon: string
  href?: string
}

const allOptions = computed<DownloadOption[]>(() => {
  const d = props.downloads
  if (!d) return []
  return [
    { os: 'macos-arm', label: 'macOS (Apple Silicon)', icon: '', href: d.macosArm },
    { os: 'macos-intel', label: 'macOS (Intel)', icon: '', href: d.macosIntel },
    { os: 'windows', label: 'Windows', icon: '⊞', href: d.windows },
    { os: 'linux', label: 'Linux', icon: '🐧', href: d.linux },
  ]
})

const primaryOption = computed(() => {
  if (detectedOS.value === 'unknown') return null
  return allOptions.value.find((o) => o.os === detectedOS.value && o.href)
})

const otherOptions = computed(() => {
  if (!primaryOption.value) return allOptions.value
  return allOptions.value.filter((o) => o.os !== primaryOption.value!.os)
})
</script>

<template>
  <div class="space-y-4">
    <h3 class="font-[Satoshi] text-lg font-semibold text-[var(--text)]">Téléchargement</h3>

    <template v-if="hasDownloads">
      <!-- Primary: detected OS -->
      <div v-if="primaryOption" class="mb-4">
        <a
          :href="primaryOption.href"
          download
          class="inline-flex items-center gap-3 px-6 py-4 rounded-lg bg-[var(--primary)] text-[var(--background)] font-medium text-lg hover:opacity-90 transition-opacity"
        >
          <span class="text-xl">{{ primaryOption.icon }}</span>
          <span>Télécharger pour {{ primaryOption.label }}</span>
        </a>
        <p class="mt-2 text-xs text-[var(--secondary)]">
          Détecté automatiquement
        </p>
      </div>

      <!-- Other OS options -->
      <div>
        <p v-if="primaryOption" class="text-sm text-[var(--secondary)] mb-2">Autres plateformes</p>
        <div class="flex flex-wrap gap-2">
          <template v-for="opt in otherOptions" :key="opt.os">
            <a
              v-if="opt.href"
              :href="opt.href"
              download
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-[var(--secondary)]/20 text-sm text-[var(--text)] hover:border-[var(--primary)]/40 transition-colors"
            >
              <span>{{ opt.icon }}</span>
              <span>{{ opt.label }}</span>
            </a>
            <span
              v-else
              class="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-[var(--secondary)]/10 text-sm text-[var(--secondary)] cursor-not-allowed"
            >
              <span>{{ opt.icon }}</span>
              <span>{{ opt.label }} — Bientôt</span>
            </span>
          </template>
        </div>
      </div>

      <!-- Homebrew -->
      <div v-if="downloads?.homebrew" class="mt-4">
        <p class="mb-2 text-sm text-[var(--secondary)]">Ou via Homebrew :</p>
        <div class="flex items-center gap-2 px-4 py-3 rounded-md bg-[var(--text)]/5 border border-[var(--secondary)]/20 font-mono text-sm text-[var(--text)]">
          <span class="text-[var(--secondary)]">$</span>
          <code>{{ downloads.homebrew }}</code>
        </div>
      </div>
    </template>

    <p v-else class="text-[var(--secondary)]">
      Pas encore de téléchargement disponible. Ce projet est en cours de développement.
    </p>
  </div>
</template>
