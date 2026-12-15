<template>
  <div class="flex min-h-screen flex-col overflow-x-clip">
    <!-- `overflow-x-clip` : les trames décoratives débordent volontairement sans
         créer de défilement horizontal ; contrairement à `hidden`, `clip` ne
         casse pas `position: sticky`. -->
    <!-- Lien d'évitement : premier élément focalisable de la page. -->
    <a
      href="#contenu"
      class="sr-only z-60 rounded-lg bg-accent-400 px-4 py-2 font-mono text-sm text-canvas focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
    >Aller au contenu</a>

    <header>
      <TheNavBar />
    </header>

    <div id="contenu" class="grow px-4 pt-32 sm:px-6">
      <slot />
    </div>

    <TheFooter />
  </div>
</template>
