<template>
  <!--
    Relevé de décision Nash : reprend le principe présenté publiquement sur
    just-nash.com (accord / divergence / refus). Exemple fictif, signalé comme
    tel dans la légende : aucune donnée client.
  -->
  <figure>
    <AppWindow title="relevé de décision · renouvellement fournisseur">
      <div class="p-5 sm:p-6">
        <p class="font-mono text-xs text-ink-muted">3 participants · 3 agents · 1 question renvoyée à un humain</p>

        <ul class="mt-5 divide-y divide-line">
          <li v-for="item in items" :key="item.label" class="flex items-start justify-between gap-4 py-3">
            <span class="text-sm leading-relaxed text-ink">{{ item.label }}</span>
            <span
              class="shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-xs"
              :class="STYLES[item.status]"
            >{{ item.status }}</span>
          </li>
        </ul>

        <div class="mt-5 rounded-lg border border-line bg-surface-2 p-4">
          <p class="font-mono text-xs text-signal-400">votre agent → vous</p>
          <p class="mt-2 text-sm leading-relaxed">
            Le fournisseur propose le prix actuel sur 24 mois. Votre brief plafonne
            l'engagement à 12 mois. Accordez-vous une exception ?
          </p>
          <p class="mt-3 font-mono text-xs text-accent-400">vous → votre agent : « On reste à 12 mois. »</p>
        </div>
      </div>
    </AppWindow>
    <figcaption class="mt-3 font-mono text-xs text-ink-muted">
      Fig. — Relevé rendu à chaque participant. Exemple fictif.
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
type Status = 'Accord' | 'Divergence' | 'Refus'

const STYLES: Record<Status, string> = {
  Accord: 'border-success/40 text-success',
  Divergence: 'border-accent-400/40 text-accent-400',
  Refus: 'border-danger/40 text-danger',
}

const items: Array<{ label: string, status: Status }> = [
  { label: 'Renouvellement au prix actuel, sur 12 mois', status: 'Accord' },
  { label: 'Palier de volume à partir de 50 licences', status: 'Accord' },
  { label: 'Accompagnement : 10 h demandées, 6 h proposées', status: 'Divergence' },
  { label: 'Engagement sur 24 mois, hors mandat', status: 'Refus' },
]
</script>
