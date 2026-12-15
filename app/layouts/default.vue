<template>
  <div class="flex min-h-screen flex-col">
    <!-- Lien d'évitement : premier élément focalisable de la page. -->
    <a
      href="#contenu"
      class="sr-only z-60 bg-ink px-4 py-2 font-mono text-sm text-paper focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >Aller au contenu</a>

    <header>
      <TheNavBar />
    </header>

    <div id="contenu" class="mx-auto w-full max-w-5xl grow px-5 pt-36 sm:px-8 sm:pt-32">
      <slot />
    </div>

    <TheFooter />
  </div>
</template>
