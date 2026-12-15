<template>
  <!--
    Graphe de flux : des sources hétérogènes traversent une étape de validation,
    un moteur (règles, agents IA), puis alimentent des interfaces. C'est le
    résumé visuel du métier : prendre des données en désordre et en faire une
    application sur mesure.

    SVG pur rendu côté serveur : visible sans JavaScript. Les paquets sont
    animés en SMIL (`animateMotion`), sans boucle JS ni dépendance. Le survol
    d'un nœud met en valeur ses liaisons ; c'est un bonus, pas une information
    nécessaire, d'où `aria-hidden` sur les nœuds et une description globale.
  -->
  <svg
    ref="svg"
    :viewBox="`0 0 ${W} ${H}`"
    class="h-auto w-full select-none"
    role="img"
    aria-labelledby="dataflow-title dataflow-desc"
  >
    <title id="dataflow-title">Flux de données d'une application sur mesure</title>
    <desc id="dataflow-desc">
      Des sources de données (API, fichiers, webhooks, base existante) passent par
      une étape de validation, puis par un moteur de règles et d'agents IA, pour
      alimenter un tableau de bord, une application mobile et une API.
    </desc>

    <!-- Colonnes -->
    <g aria-hidden="true">
      <text
        v-for="column in columns"
        :key="column.label"
        :x="column.x"
        y="22"
        text-anchor="middle"
        class="fill-ink-muted font-mono text-[10px] tracking-[0.2em] uppercase"
      >{{ column.label }}</text>
    </g>

    <!-- Liaisons -->
    <g aria-hidden="true" fill="none">
      <path
        v-for="edge in edges"
        :id="`edge-${edge.id}`"
        :key="edge.id"
        :d="edge.d"
        class="transition-[stroke,stroke-opacity] duration-300"
        :class="isLit(edge) ? 'stroke-signal-400' : 'stroke-line-strong'"
        :stroke-opacity="isLit(edge) ? 0.9 : 0.45"
        stroke-width="1.25"
      />
    </g>

    <!-- Paquets de données en transit -->
    <g aria-hidden="true">
      <circle
        v-for="packet in packets"
        :key="packet.key"
        r="2.6"
        :class="packet.accent ? 'fill-accent-400' : 'fill-signal-300'"
      >
        <animateMotion
          :dur="`${packet.dur}s`"
          :begin="`${packet.begin}s`"
          repeatCount="indefinite"
          calcMode="spline"
          keyTimes="0;1"
          keySplines="0.4 0 0.2 1"
        >
          <mpath :href="`#edge-${packet.edge}`" />
        </animateMotion>
      </circle>
    </g>

    <!-- Nœuds -->
    <g aria-hidden="true">
      <g
        v-for="node in nodes"
        :key="node.id"
        class="cursor-default"
        @mouseenter="active = node.id"
        @mouseleave="active = null"
      >
        <rect
          :x="node.x - node.w / 2"
          :y="node.y - 15"
          :width="node.w"
          height="30"
          rx="7"
          class="transition-colors duration-300"
          :class="active === node.id || isNeighbour(node.id)
            ? 'fill-surface-2 stroke-signal-400'
            : node.core ? 'fill-surface-2 stroke-accent-400' : 'fill-surface stroke-line-strong'"
          stroke-width="1"
        />
        <circle
          :cx="node.x - node.w / 2 + 12"
          :cy="node.y"
          r="2.5"
          :class="node.core ? 'fill-accent-400' : 'fill-signal-400'"
        />
        <text
          :x="node.x + 6"
          :y="node.y + 4"
          text-anchor="middle"
          class="font-mono text-[11px]"
          :class="node.core ? 'fill-ink' : 'fill-ink-soft'"
        >{{ node.label }}</text>
      </g>
    </g>
  </svg>
</template>

<script setup lang="ts">
type FlowNode = { id: string, label: string, x: number, y: number, w: number, core?: boolean }
type Edge = { id: string, from: string, to: string, d: string }

const W = 640
const H = 380

const columns = [
  { label: 'sources', x: 70 },
  { label: 'validation', x: 238 },
  { label: 'moteur', x: 404 },
  { label: 'interfaces', x: 570 },
]

const nodes: FlowNode[] = [
  { id: 'api', label: 'API', x: 70, y: 92, w: 92 },
  { id: 'csv', label: 'CSV/Excel', x: 70, y: 166, w: 112 },
  { id: 'hook', label: 'webhooks', x: 70, y: 240, w: 104 },
  { id: 'legacy', label: 'base SQL', x: 70, y: 314, w: 104 },
  { id: 'schema', label: 'schéma', x: 238, y: 203, w: 100, core: true },
  { id: 'rules', label: 'règles', x: 404, y: 150, w: 96 },
  { id: 'agents', label: 'agents IA', x: 404, y: 256, w: 112 },
  { id: 'dash', label: 'dashboard', x: 570, y: 112, w: 112 },
  { id: 'mobile', label: 'mobile', x: 570, y: 203, w: 96 },
  { id: 'api-out', label: 'API', x: 570, y: 294, w: 80 },
]

const LINKS: Array<[string, string]> = [
  ['api', 'schema'], ['csv', 'schema'], ['hook', 'schema'], ['legacy', 'schema'],
  ['schema', 'rules'], ['schema', 'agents'], ['rules', 'agents'],
  ['rules', 'dash'], ['rules', 'mobile'], ['agents', 'mobile'], ['agents', 'api-out'], ['agents', 'dash'],
]

const byId = Object.fromEntries(nodes.map(node => [node.id, node]))

/** Courbe de Bézier horizontale entre le bord droit d'un nœud et le bord gauche du suivant. */
function curve(a: FlowNode, b: FlowNode): string {
  if (a.x === b.x) {
    // Liaison verticale dans une même colonne (règles → agents).
    return `M ${a.x} ${a.y + 15} L ${b.x} ${b.y - 15}`
  }
  const x1 = a.x + a.w / 2
  const x2 = b.x - b.w / 2
  const mid = (x1 + x2) / 2
  return `M ${x1} ${a.y} C ${mid} ${a.y}, ${mid} ${b.y}, ${x2} ${b.y}`
}

const edges: Edge[] = LINKS.map(([from, to]) => ({
  id: `${from}-${to}`,
  from,
  to,
  d: curve(byId[from]!, byId[to]!),
}))

/**
 * Cadence déterministe (pas de `Math.random`) : le rendu serveur et le rendu
 * client produisent le même balisage, donc aucune erreur d'hydratation.
 */
const packets = edges.flatMap((edge, index) => {
  const dur = 2.4 + (index % 4) * 0.45
  return [0, 1].map(n => ({
    key: `${edge.id}-${n}`,
    edge: edge.id,
    dur,
    begin: -((index * 0.37 + n * dur / 2) % dur),
    accent: edge.from === 'schema' && n === 0,
  }))
})

const active = ref<string | null>(null)

function isLit(edge: Edge): boolean {
  return active.value !== null && (edge.from === active.value || edge.to === active.value)
}

function isNeighbour(id: string): boolean {
  return active.value !== null
    && edges.some(edge => (edge.from === active.value && edge.to === id) || (edge.to === active.value && edge.from === id))
}

// SMIL ne se pilote pas en CSS : on fige l'animation si l'utilisateur
// demande moins de mouvement.
const svg = ref<SVGSVGElement | null>(null)
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    svg.value?.pauseAnimations()
  }
})
</script>
