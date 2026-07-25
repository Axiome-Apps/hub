<script setup lang="ts">
import { ref } from 'vue'

const role = ref<'dev' | 'designer'>('dev')
</script>

<template>
  <div>
    <!-- Toggle -->
    <div class="flex justify-center">
      <div class="inline-flex rounded-lg border border-[var(--secondary)]/20 p-1">
        <button
          @click="role = 'dev'"
          :class="[
            'px-5 py-2.5 rounded-md text-sm font-medium transition-colors',
            role === 'dev'
              ? 'bg-[var(--primary)] text-[var(--background)]'
              : 'text-[var(--secondary)] hover:text-[var(--text)]',
          ]"
        >
          Je suis développeur
        </button>
        <button
          @click="role = 'designer'"
          :class="[
            'px-5 py-2.5 rounded-md text-sm font-medium transition-colors',
            role === 'designer'
              ? 'bg-[var(--primary)] text-[var(--background)]'
              : 'text-[var(--secondary)] hover:text-[var(--text)]',
          ]"
        >
          Je suis designer
        </button>
      </div>
    </div>

    <!-- Dev path -->
    <div v-if="role === 'dev'" class="mt-12 space-y-12">
      <section>
        <h2 class="font-[Satoshi] text-2xl font-bold text-[var(--text)]">Comment contribuer</h2>
        <ol class="mt-6 space-y-6">
          <li class="flex gap-4">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)] font-[Satoshi] font-bold text-sm">1</span>
            <div>
              <h3 class="font-semibold text-[var(--text)]">Choisissez un projet</h3>
              <p class="mt-1 text-sm text-[var(--secondary)]">Parcourez les repos ci-dessous et trouvez celui qui correspond à votre stack.</p>
            </div>
          </li>
          <li class="flex gap-4">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)] font-[Satoshi] font-bold text-sm">2</span>
            <div>
              <h3 class="font-semibold text-[var(--text)]">Consultez les issues</h3>
              <p class="mt-1 text-sm text-[var(--secondary)]">
                Cherchez les issues marquées
                <code class="bg-[var(--text)]/5 px-1.5 py-0.5 rounded text-xs">good first issue</code>
                pour commencer.
              </p>
            </div>
          </li>
          <li class="flex gap-4">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)] font-[Satoshi] font-bold text-sm">3</span>
            <div>
              <h3 class="font-semibold text-[var(--text)]">Fork & PR</h3>
              <p class="mt-1 text-sm text-[var(--secondary)]">Forkez le repo, créez une branche, faites vos modifications et ouvrez une Pull Request.</p>
            </div>
          </li>
        </ol>
      </section>

      <section>
        <h2 class="font-[Satoshi] text-2xl font-bold text-[var(--text)]">Stack technique</h2>
        <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div class="rounded-lg border border-[var(--secondary)]/20 p-4">
            <h3 class="font-semibold text-[var(--text)]">Apps desktop</h3>
            <p class="mt-1 text-sm text-[var(--secondary)]">Tauri 2 + React 19 ou Vue 3 + Rust + Vite</p>
          </div>
          <div class="rounded-lg border border-[var(--secondary)]/20 p-4">
            <h3 class="font-semibold text-[var(--text)]">Backend web</h3>
            <p class="mt-1 text-sm text-[var(--secondary)]">Bun + Elysia + PostgreSQL</p>
          </div>
          <div class="rounded-lg border border-[var(--secondary)]/20 p-4">
            <h3 class="font-semibold text-[var(--text)]">Styling</h3>
            <p class="mt-1 text-sm text-[var(--secondary)]">Tailwind CSS v4 + design tokens partagés</p>
          </div>
          <div class="rounded-lg border border-[var(--secondary)]/20 p-4">
            <h3 class="font-semibold text-[var(--text)]">Site vitrine</h3>
            <p class="mt-1 text-sm text-[var(--secondary)]">Astro + Vue islands + SQLite</p>
          </div>
        </div>
      </section>
    </div>

    <!-- Designer path -->
    <div v-if="role === 'designer'" class="mt-12 space-y-12">
      <section>
        <h2 class="font-[Satoshi] text-2xl font-bold text-[var(--text)]">Contribuer sans coder</h2>
        <p class="mt-2 text-[var(--secondary)]">
          Pas besoin de connaître Git ou GitHub.
          On n'a pas encore de design system figé ni de process rodé — c'est le moment idéal pour poser les bases avec nous.
        </p>
        <ol class="mt-6 space-y-6">
          <li class="flex gap-4">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)] font-[Satoshi] font-bold text-sm">1</span>
            <div>
              <h3 class="font-semibold text-[var(--text)]">Explorez le design system</h3>
              <p class="mt-1 text-sm text-[var(--secondary)]">
                Consultez nos composants et tokens sur
                <a href="https://histoire.axiome.dev" class="text-[var(--primary)] hover:underline">Histoire</a>
                pour comprendre la base visuelle d'Axiome (couleurs, typographies, composants).
              </p>
            </div>
          </li>
          <li class="flex gap-4">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)] font-[Satoshi] font-bold text-sm">2</span>
            <div>
              <h3 class="font-semibold text-[var(--text)]">Proposez sur Figma</h3>
              <p class="mt-1 text-sm text-[var(--secondary)]">
                Dupliquez notre
                <a href="#" class="text-[var(--primary)] hover:underline">Figma community file</a>
                et proposez vos maquettes, améliorations ou nouveaux composants.
                Utilisez l'outil que vous maîtrisez déjà.
              </p>
            </div>
          </li>
          <li class="flex gap-4">
            <span class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[var(--primary)] font-[Satoshi] font-bold text-sm">3</span>
            <div>
              <h3 class="font-semibold text-[var(--text)]">Échangez sur Discord</h3>
              <p class="mt-1 text-sm text-[var(--secondary)]">
                Rejoignez le canal
                <code class="bg-[var(--text)]/5 px-1.5 py-0.5 rounded text-xs">#design</code>
                pour discuter de vos idées et partager vos retours. On est peu pour l'instant, donc chaque voix compte vraiment.
              </p>
            </div>
          </li>
        </ol>
      </section>

      <section>
        <h2 class="font-[Satoshi] text-2xl font-bold text-[var(--text)]">Ce qu'on recherche</h2>
        <div class="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div class="rounded-lg border border-[var(--secondary)]/20 p-4">
            <h3 class="font-semibold text-[var(--text)]">Audit UX</h3>
            <p class="mt-1 text-sm text-[var(--secondary)]">Identifier les frictions dans les apps existantes et proposer des améliorations.</p>
          </div>
          <div class="rounded-lg border border-[var(--secondary)]/20 p-4">
            <h3 class="font-semibold text-[var(--text)]">Maquettes & wireframes</h3>
            <p class="mt-1 text-sm text-[var(--secondary)]">Concevoir les interfaces des nouvelles fonctionnalités ou des apps à venir.</p>
          </div>
          <div class="rounded-lg border border-[var(--secondary)]/20 p-4">
            <h3 class="font-semibold text-[var(--text)]">Design system</h3>
            <p class="mt-1 text-sm text-[var(--secondary)]">Enrichir et maintenir les composants visuels partagés entre toutes les apps.</p>
          </div>
          <div class="rounded-lg border border-[var(--secondary)]/20 p-4">
            <h3 class="font-semibold text-[var(--text)]">Illustrations & icônes</h3>
            <p class="mt-1 text-sm text-[var(--secondary)]">Créer des assets visuels uniques pour donner une identité forte à Axiome.</p>
          </div>
        </div>
      </section>

      <section class="rounded-xl bg-[var(--primary)]/5 border border-[var(--primary)]/20 p-6">
        <h3 class="font-[Satoshi] font-semibold text-[var(--text)]">Pourquoi c'est important</h3>
        <p class="mt-2 text-sm text-[var(--secondary)]">
          Soyons honnêtes : l'open source manque cruellement de designers.
          La plupart des logiciels libres ont des interfaces pensées par des développeurs, pour des développeurs.
          Axiome s'adresse à des artisans et des TPE — des gens qui n'ont ni le temps ni l'envie
          de se battre avec une interface mal pensée. Sans vous, on fera un outil fonctionnel. Avec vous, on fera un outil que les gens auront envie d'utiliser.
        </p>
        <p class="mt-4 text-sm text-[var(--secondary)]">
          La propriété intellectuelle a longtemps été une source de discorde entre développeurs et designers.
          Mais à l'ère de l'IA, il est temps de redéfinir cette notion.
          L'humain ne crée pas à partir de rien.
          <em class="text-[var(--text)] font-medium">Ex nihilo nihil fit.</em>
          Ou pour les plus physiciens d'entre vous :
          <em class="text-[var(--text)] font-medium">Rien ne se perd, rien ne se crée, tout se transforme.</em>
        </p>
        <p class="mt-4 text-sm text-[var(--secondary)]">
          C'est avec cette philosophie que notre monde de demain va devoir se construire,
          et Axiome a la volonté d'être un pionnier de cette vision.
          Rejoignez notre communauté de partage et de transformation.
          Nous nous améliorons ensemble — et peut-être découvrirez-vous
          le produit que vous utiliserez demain.
        </p>
      </section>
    </div>
  </div>
</template>
