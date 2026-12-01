// Vercel serverless function – the only place that talks to the CMS, always through the official
// BuildFree SDK (npm "buildfree"): getRecords, getForm, submitForm and the SDK's payments client for orders.
// The API key, the coupon list and all pricing stay on the server; the browser only ever
// sends product ids + quantities and gets back the result.
//
//   GET  /api/cms?resource=products           products
//   GET  /api/cms?resource=review             reviews
//   GET  /api/cms?resource=coupon&code=XYZ    -> { valid, code, amount } (never the list)
//   POST /api/cms?action=pay                  { items, coupon, customer } -> saves the order, then creates the
//                                             Razorpay order for that submission { submissionId, amount, items }
//   GET  /api/cms?form=paymentform            checkout form fields (BuildFree SDK getForm), minus auto-filled ones
//   POST /api/cms?form=paymentform            { items, coupon, customer } -> saves the order (Cash on Delivery)
//   GET  /api/cms?form=reviewform             review form fields (SDK getForm), minus productId / productName
//   POST /api/cms?form=reviewform             { productId, values } -> review submission (product filled in here)

import { BuildFree } from 'buildfree'

// BuildFree project + collection names
const PRODUCTS = 'products'
const READABLE = [PRODUCTS, 'review'] // collections the browser may read

// Checkout form in BuildFree – its fields drive the checkout page
const PROJECT = 'ecommerce'
const ORDER_FORM = 'paymentform'
// Filled in here from the cart – never typed by the customer
const AUTO_FIELDS = ['productId', 'ProductName', 'finalpricenumber']

// BuildFree backend: production (https://api.buildfree.dev) unless BUILDFREE_ENV=development
// (https://api-dev.buildfree.dev) is set – same default as the SDK itself.
let sdk
const buildfree = () =>
  (sdk ??= new BuildFree({ apiKey: process.env.CMS_API_KEY, environment: process.env.BUILDFREE_ENV || 'production' }))

// A BuildFree form's fields, in display order
const getFormFields = async (formSlug) => {
  const form = await buildfree().getForm({ projectSlug: PROJECT, formSlug })
  return [...(form?.fields ?? [])].sort((a, b) => a.displayOrder - b.displayOrder)
}
const getOrderForm = () => getFormFields(ORDER_FORM)

// Review form – productId / productName are filled from the product being reviewed, never typed
const REVIEW_FORM = 'reviewform'
const REVIEW_AUTO = ['productid', 'productname']
const isReviewAuto = (f) => REVIEW_AUTO.includes(f.name.toLowerCase())

class HttpError extends Error {
  constructor(status, message) {
    super(message)
    this.status = status
  }
}

// Payment order in BuildFree's { submissionId, amount, items: [{ recordId, quantity }] } format.
// SDK 1.0.10's createOrder() only sends { recordId, submissionId, amount }, so this posts through the SDK's own
// payments client (same base URL, API key and headers). Switch back to createOrder() once the SDK supports items.
const createOrder = async (order) => {
  try {
    return (await buildfree().payments.client.post('/public/orders', order)).data
  } catch (err) {
    buildfree().payments.handleError(err) // rethrows with the API's status + message
  }
}

// All records of a collection: { success, count, data: [...] }
const records = (collectionSlug) => buildfree().getRecords({ projectSlug: PROJECT, collectionSlug })

const findCoupon = async (code) => {
  const wanted = String(code ?? '').trim().toLowerCase()
  if (!wanted) return null
  const body = await records('couponcode')
  return (body?.data ?? []).find((r) => String(r.data?.couponcode ?? '').toLowerCase() === wanted) ?? null
}

// Same rule as the site: free shipping from ₹999 (keep in sync with shippingFor in src/services/api.js)
const shippingFor = (subtotal) => (subtotal >= 999 || subtotal === 0 ? 0 : 79)

// Rebuild the order from CMS data – prices, discount and total never come from the browser
const priceOrder = async ({ items, coupon }) => {
  if (!Array.isArray(items) || !items.length) throw new HttpError(400, 'Your cart is empty')
  const [products, hit] = await Promise.all([records(PRODUCTS), findCoupon(coupon)])

  const lines = items.map(({ id, qty }) => {
    const record = (products?.data ?? []).find((p) => p.recordId === id)
    if (!record) throw new HttpError(400, 'A product in your cart is no longer available')
    const price = Number(record.data.price) || 0
    const discount = Number(record.data.discountprice) || 0
    return {
      id,
      name: record.data.productname,
      qty: Math.min(Math.max(parseInt(qty, 10) || 1, 1), 99),
      unit: discount > 0 && discount < price ? discount : price,
    }
  })

  const subtotal = lines.reduce((n, l) => n + l.unit * l.qty, 0)
  const less = Math.min(hit ? Number(hit.data.lessprice) || 0 : 0, subtotal)
  return { lines, total: subtotal - less + shippingFor(subtotal - less) }
}

// Save the order in the "paymentform" form. Every field of the BuildFree form is sent: product id/name and
// final price are filled in here, the rest comes from what the customer typed (numbers kept as numbers).
const saveOrder = async (order) => {
  const { customer = {} } = order
  const [{ lines, total }, fields] = await Promise.all([priceOrder(order), getOrderForm()])
  const auto = {
    productId: lines.map((l) => l.id).join(', '),
    ProductName: lines.map((l) => (l.qty > 1 ? `${l.name} × ${l.qty}` : l.name)).join(', '),
    finalpricenumber: total,
  }
  const data = Object.fromEntries(
    fields.map((f) => {
      if (f.name in auto) return [f.name, auto[f.name]]
      const value = String(customer[f.name] ?? '').trim()
      return [f.name, f.type === 'NUMBER' ? Number(value.replace(/\D/g, '')) : value]
    }),
  )
  try {
    const body = await buildfree().submitForm({ projectSlug: PROJECT, formSlug: ORDER_FORM, data })
    return { status: 200, body, total, lines }
  } catch (err) {
    return { status: err.status ?? 502, body: err.response ?? { success: false, message: err.message }, total, lines }
  }
}

// The CMS answers a form submit with { success, message, submissionId }
const submissionIdOf = (body) => body?.submissionId ?? null

export default async function handler(req, res) {
  const { resource, code, form, action } = req.query

  try {
    if (req.method === 'GET' && resource === 'coupon') {
      const hit = await findCoupon(code)
      return res.status(200).json(hit ? { valid: true, code: hit.data.couponcode, amount: Number(hit.data.lessprice) || 0 } : { valid: false })
    }

    if (req.method === 'GET' && READABLE.includes(resource)) {
      return res.status(200).json(await records(resource))
    }

    // Online payment: save the order form first, then create the Razorpay order:
    //   submissionId = the saved paymentform submission, so the webhook can update it
    //   amount       = server-calculated total in paise
    //   items        = every product in the order: [{ recordId, quantity }]
    //   amount       = server-calculated total in paise
    if (req.method === 'POST' && action === 'pay') {
      const saved = await saveOrder(req.body ?? {})
      if (saved.status >= 400 || saved.body.success === false)
        return res.status(saved.status >= 400 ? saved.status : 502).json({ success: false, message: saved.body.message ?? 'Could not save the order' })
      const submissionId = submissionIdOf(saved.body)
      if (!submissionId) return res.status(502).json({ success: false, message: 'Order saved, but the CMS did not return its record id' })

      const body = await createOrder({
        submissionId,
        amount: saved.total * 100,
        items: saved.lines.map((l) => ({ recordId: l.id, quantity: l.qty })),
      })
      if (!body?.success) return res.status(502).json({ success: false, message: body?.message ?? 'Could not start the payment' })
      const { orderId, razorpayOrderId, amount, currency, keyId } = body.data
      return res.status(200).json({ success: true, submissionId, orderId, total: saved.total, razorpayOrderId, amount, currency, keyId })
    }

    // Checkout form fields from BuildFree (auto-filled ones are left out)
    if (req.method === 'GET' && form === ORDER_FORM) {
      const fields = await getOrderForm()
      return res.status(200).json({ success: true, fields: fields.filter((f) => !AUTO_FIELDS.includes(f.name)) })
    }

    // Cash on Delivery: just save the order
    if (req.method === 'POST' && form === 'paymentform') {
      const { status, body, total } = await saveOrder(req.body ?? {})
      return res.status(status).json({ ...body, total })
    }

    // Review form fields from BuildFree (productId / productName are left out – filled in on submit)
    if (req.method === 'GET' && form === REVIEW_FORM) {
      const fields = await getFormFields(REVIEW_FORM)
      return res.status(200).json({ success: true, fields: fields.filter((f) => !isReviewAuto(f)) })
    }

    // Save a review: productId = the product's record id, productName looked up from the CMS
    if (req.method === 'POST' && form === REVIEW_FORM) {
      const { productId, values = {} } = req.body ?? {}
      const [fields, products] = await Promise.all([getFormFields(REVIEW_FORM), records(PRODUCTS)])
      const product = (products?.data ?? []).find((p) => p.recordId === productId)
      if (!product) throw new HttpError(400, 'This product is no longer available')
      const auto = { productid: productId, productname: product.data.productname }
      const data = Object.fromEntries(
        fields.map((f) => {
          if (isReviewAuto(f)) return [f.name, auto[f.name.toLowerCase()]]
          const value = String(values[f.name] ?? '').trim()
          return [f.name, f.type === 'NUMBER' ? Number(value.replace(/\D/g, '')) : value]
        }),
      )
      // star rating: always saved in "StarRating" as a whole number 1–5 (3 stars -> 3)
      const stars = Math.round(Number(values.StarRating))
      if (!(stars >= 1 && stars <= 5)) throw new HttpError(400, 'Please select a star rating.')
      data.StarRating = stars
      return res.status(200).json(await buildfree().submitForm({ projectSlug: PROJECT, formSlug: REVIEW_FORM, data }))
    }

    return res.status(404).json({ success: false, message: 'Not found' })
  } catch (err) {
    if (err instanceof HttpError) return res.status(err.status).json({ success: false, message: err.message })
    // errors thrown by the BuildFree SDK carry the API's status and message
    if (err.status) return res.status(err.status).json({ success: false, message: err.message })
    return res.status(502).json({ success: false, message: 'CMS is not reachable. Please try again.' })
  }
}
