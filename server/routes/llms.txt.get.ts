export default defineEventHandler((event) => {
  setResponseHeaders(event, {
    'Content-Type': 'text/plain; charset=utf-8',
    'Cache-Control': 'public, max-age=3600',
  })
  return buildLlmsTxt(useRuntimeConfig(event).public.siteUrl, false)
})
