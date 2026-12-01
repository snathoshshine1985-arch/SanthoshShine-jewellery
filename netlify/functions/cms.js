// Netlify function: runs the same API code as Vercel (api/cms.js), so the site's /api/cms works on Netlify.
// netlify.toml rewrites /api/cms -> /.netlify/functions/cms. The BuildFree key comes from Netlify's
// environment variables (CMS_API_KEY, optional BUILDFREE_ENV) – never from the browser.
import cmsHandler from '../../api/cms.js'

export default async (request) => {
  const url = new URL(request.url)
  const text = request.method === 'GET' || request.method === 'HEAD' ? '' : await request.text()
  let body
  try {
    body = text ? JSON.parse(text) : undefined
  } catch {
    body = undefined
  }

  // adapt Netlify's Request/Response to the (req, res) style api/cms.js uses
  const req = { method: request.method, query: Object.fromEntries(url.searchParams), body }
  return new Promise((resolve) => {
    const res = {
      statusCode: 200,
      status(code) {
        this.statusCode = code
        return this
      },
      json(data) {
        resolve(new Response(JSON.stringify(data), { status: this.statusCode, headers: { 'Content-Type': 'application/json' } }))
      },
    }
    Promise.resolve(cmsHandler(req, res)).catch(() =>
      resolve(new Response(JSON.stringify({ success: false, message: 'Server error. Please try again.' }), { status: 500 })),
    )
  })
}
