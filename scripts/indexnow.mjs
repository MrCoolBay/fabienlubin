#!/usr/bin/env node
/**
 * Soumet les URL du sitemap à IndexNow (Bing, Yandex, Seznam, Naver…).
 *
 *   NUXT_INDEXNOW_KEY=<clé> node scripts/indexnow.mjs
 *
 * La même clé doit être configurée sur le serveur (route /indexnow.txt).
 * Google ne participe pas à IndexNow : il passe par le sitemap et la Search Console.
 */
const SITE = process.env.NUXT_PUBLIC_SITE_URL || 'https://www.fabienlubin.fr'
const KEY = process.env.NUXT_INDEXNOW_KEY

if (!KEY) {
  console.error('NUXT_INDEXNOW_KEY manquant')
  process.exit(1)
}

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text()
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
const host = new URL(SITE).host

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: KEY, keyLocation: `${SITE}/indexnow.txt`, urlList }),
})

console.log(`IndexNow : ${urlList.length} URL soumises → HTTP ${response.status}`)
process.exit(response.ok ? 0 : 1)
