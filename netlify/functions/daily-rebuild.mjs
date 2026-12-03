/** Rebuilds the site once a day so expired promotions drop out. */
export default async () => {
  const hook = process.env.NETLIFY_BUILD_HOOK
  if (!hook) {
    console.error('NETLIFY_BUILD_HOOK is not set')
    return new Response('missing hook', { status: 500 })
  }
  const response = await fetch(hook, { method: 'POST' })
  if (!response.ok) console.error(`Build hook failed: ${response.status}`)
  return new Response(null, { status: response.ok ? 200 : 502 })
}

export const config = { schedule: '@daily' }
