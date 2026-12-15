<template>
  <div class="relative mx-auto aspect-square w-full max-w-[400px] bg-canvas">
    <canvas
      ref="gameCanvas"
      class="h-full w-full border border-line"
      :width="canvasWidth"
      :height="canvasHeight"
      role="img"
      aria-label="Jeu du serpent : se dirige avec les flèches du clavier"
    />

    <div class="absolute top-3 left-3 font-mono text-sm text-success">
      score: {{ score }}
    </div>

    <div v-if="gameOver" class="absolute inset-0 flex items-center justify-center bg-canvas/85">
      <div class="text-center font-mono">
        <p class="mb-4 text-2xl font-bold text-danger">GAME OVER</p>
        <button
          type="button"
          class="rounded-sm bg-accent-400 px-4 py-2 text-canvas hover:bg-accent-300"
          @click="startGame"
        >
          rejouer()
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

// Constantes du jeu
const canvasWidth = 400
const canvasHeight = 400
const gridSize = 20
const boardWidth = canvasWidth / gridSize
const boardHeight = canvasHeight / gridSize
const gameSpeed = ref(150)

/** Couleurs lues dans les jetons de la charte (main.css), jamais en dur. */
const palette = { bg: '', grid: '', snake: '', food: '' }
function readPalette() {
  const css = getComputedStyle(document.documentElement)
  palette.bg = css.getPropertyValue('--color-canvas').trim()
  palette.grid = css.getPropertyValue('--color-surface-2').trim()
  palette.snake = css.getPropertyValue('--color-signal-400').trim()
  palette.food = css.getPropertyValue('--color-accent-400').trim()
}

// Refs
const gameCanvas = ref(null)
const ctx = ref(null)
const snake = ref([])
const food = ref({ x: 0, y: 0 })
const direction = ref('right')
const gameLoop = ref(null)
const score = ref(0)
const gameOver = ref(false)

// Démarrage du jeu
const startGame = () => {
  snake.value = [
    { x: 3, y: 1 },
    { x: 2, y: 1 },
    { x: 1, y: 1 }
  ]
  direction.value = 'right'
  score.value = 0
  gameOver.value = false
  spawnFood()
  if (gameLoop.value) clearInterval(gameLoop.value)
  gameLoop.value = setInterval(update, gameSpeed.value)
}

// Spawn de la nourriture (corrigé pour rester dans les limites)
const spawnFood = () => {
  const availableSpots = []

  // Créer une liste de toutes les positions disponibles
  for (let x = 0; x < boardWidth; x++) {
    for (let y = 0; y < boardHeight; y++) {
      // Vérifier si la position n'est pas occupée par le serpent
      if (!snake.value.some(segment => segment.x === x && segment.y === y)) {
        availableSpots.push({ x, y })
      }
    }
  }

  // Choisir une position aléatoire parmi les disponibles
  const randomIndex = Math.floor(Math.random() * availableSpots.length)
  food.value = availableSpots[randomIndex]
}

// Mise à jour du jeu
const update = () => {
  const head = { ...snake.value[0] }

  switch (direction.value) {
    case 'up': head.y--; break
    case 'down': head.y++; break
    case 'left': head.x--; break
    case 'right': head.x++; break
  }

  // Collision avec les murs (maintenant visuellement cohérent avec les bordures)
  if (head.x < 0 || head.x >= boardWidth || head.y < 0 || head.y >= boardHeight) {
    endGame()
    return
  }

  // Collision avec soi-même
  if (snake.value.some(segment => segment.x === head.x && segment.y === head.y)) {
    endGame()
    return
  }

  snake.value.unshift(head)

  // Manger la nourriture
  if (head.x === food.value.x && head.y === food.value.y) {
    score.value += 10
    spawnFood()
  } else {
    snake.value.pop()
  }

  draw()
}

// Dessin amélioré avec grille et bordures
const draw = () => {
  if (!ctx.value) return

  // Effacer le canvas
  ctx.value.fillStyle = palette.bg
  ctx.value.fillRect(0, 0, canvasWidth, canvasHeight)

  // Dessiner la grille (optionnel, pour le débogage)
  ctx.value.strokeStyle = palette.grid
  for (let x = 0; x < canvasWidth; x += gridSize) {
    ctx.value.beginPath()
    ctx.value.moveTo(x, 0)
    ctx.value.lineTo(x, canvasHeight)
    ctx.value.stroke()
  }
  for (let y = 0; y < canvasHeight; y += gridSize) {
    ctx.value.beginPath()
    ctx.value.moveTo(0, y)
    ctx.value.lineTo(canvasWidth, y)
    ctx.value.stroke()
  }

  // Serpent : la tête est opaque, la queue s'estompe.
  snake.value.forEach((segment, index) => {
    ctx.value.globalAlpha = Math.max(0.25, 1 - index / snake.value.length)
    ctx.value.fillStyle = palette.snake
    ctx.value.fillRect(
        segment.x * gridSize + 1,
        segment.y * gridSize + 1,
        gridSize - 2,
        gridSize - 2
    )
  })

  ctx.value.globalAlpha = 1

  // Nourriture
  ctx.value.fillStyle = palette.food
  ctx.value.beginPath()
  ctx.value.arc(
      food.value.x * gridSize + gridSize/2,
      food.value.y * gridSize + gridSize/2,
      gridSize/3,
      0,
      Math.PI * 2
  )
  ctx.value.fill()
}

const handleKeydown = (e) => {
  // Les flèches pilotent le jeu : la page ne doit pas défiler pendant la partie.
  if (e.key.startsWith('Arrow')) e.preventDefault()
  switch (e.key) {
    case 'ArrowUp':
      if (direction.value !== 'down') direction.value = 'up'
      break
    case 'ArrowDown':
      if (direction.value !== 'up') direction.value = 'down'
      break
    case 'ArrowLeft':
      if (direction.value !== 'right') direction.value = 'left'
      break
    case 'ArrowRight':
      if (direction.value !== 'left') direction.value = 'right'
      break
  }
}

const endGame = () => {
  clearInterval(gameLoop.value)
  gameOver.value = true
}

onMounted(() => {
  readPalette()
  ctx.value = gameCanvas.value.getContext('2d')
  window.addEventListener('keydown', handleKeydown)
  startGame()
})

onUnmounted(() => {
  if (gameLoop.value) clearInterval(gameLoop.value)
  window.removeEventListener('keydown', handleKeydown)
})
</script>