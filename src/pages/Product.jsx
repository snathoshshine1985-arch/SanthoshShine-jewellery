import { Fragment, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaRegStar, FaStar } from 'react-icons/fa'
import { FiCheckCircle, FiEdit3, FiMinus, FiPlus, FiSend, FiShoppingBag, FiStar, FiTruck } from 'react-icons/fi'
import ProductCard from '../components/ProductCard'
import SectionTitle from '../components/SectionTitle'
import { useCart } from '../context/CartContext'
import { api, errorMessage, formatPrice, NO_DATA, useApi } from '../services/api'

export default function Product() {
  const { slug } = useParams()
  const { data: product, loading, error } = useApi(() => api.getProduct(slug), [slug])
  const { data: related } = useApi(() => (product ? api.getProducts({ category: product.category }) : Promise.resolve([])), [product])
  const [reviewKey, setReviewKey] = useState(0)
  const { data: reviews, loading: reviewsLoading, error: reviewsError } = useApi(() => api.getReviews(slug), [slug, reviewKey])
  const { add } = useCart()
  const navigate = useNavigate()
  const [active, setActive] = useState(0)
  const [qty, setQty] = useState(1)

  // Skeleton in the same layout as the page, shown only while the product request is in flight
  if (loading)
    return (
      <section className="mx-auto max-w-7xl px-4 py-10" aria-busy="true" aria-label="Loading product">
        <div className="skeleton mb-6 h-3 w-48 rounded" />
        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          <div>
            <div className="skeleton mx-auto aspect-square max-w-2xl rounded-2xl" />
            <div className="mx-auto mt-4 flex max-w-2xl gap-3">
              {[0, 1, 2].map((n) => <div key={n} className="skeleton h-24 w-28 rounded-xl" />)}
            </div>
          </div>
          <div className="max-w-md space-y-4">
            <div className="skeleton h-3 w-40 rounded" />
            <div className="skeleton h-9 w-full rounded" />
            <div className="skeleton h-9 w-2/3 rounded" />
            <div className="skeleton mt-6 h-7 w-1/3 rounded" />
            <div className="skeleton h-3 w-3/5 rounded" />
            <div className="skeleton mt-6 h-12 w-40 rounded-full" />
            <div className="space-y-3 pt-6">
              <div className="skeleton h-12 w-full rounded-full" />
              <div className="skeleton h-12 w-full rounded-full" />
            </div>
            <div className="space-y-3 pt-6">
              {[90, 75, 60, 80].map((w) => <div key={w} className="skeleton h-4 rounded" style={{ width: `${w}%` }} />)}
            </div>
          </div>
        </div>
      </section>
    )
  if (!product)
    return (
      <div className="py-24 text-center">
        {/* request failed -> its error message; request worked but no such product -> not found */}
        <p className={error ? 'text-red-600' : 'text-ink/60'}>{error ? errorMessage(error) : 'Product not found.'}</p>
        <Link to="/shop" className="gold-btn mt-6">Back to shop</Link>
      </div>
    )

  const { name, price, salePrice, images, rating, inStock, description, features } = product

  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-10">
        <nav className="mb-6 text-xs text-ink/50 capitalize">
          <Link to="/" className="hover:text-gold-600">Home</Link> / <Link to={`/shop/${product.category}`} className="hover:text-gold-600">{product.categoryName}</Link>
          {product.subcategory && <> / <Link to={`/shop/${product.category}?sub=${product.subSlug}`} className="hover:text-gold-600">{product.subcategory}</Link></>}
        </nav>

        <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr] lg:gap-16">
          {/* Gallery: large image, thumbnails underneath */}
          <div>
            <div className="mx-auto max-w-2xl overflow-hidden rounded-2xl border border-gold-100 bg-cream shadow-lg">
              <img src={images[active]} alt={name} className="aspect-square w-full object-cover" />
            </div>
            {images.length > 1 && (
              <div className="mx-auto mt-4 flex max-w-2xl gap-3 overflow-x-auto no-scrollbar">
                {images.map((src, n) => (
                  <button
                    key={src + n}
                    onClick={() => setActive(n)}
                    aria-label={`Image ${n + 1}`}
                    className={`h-24 w-28 shrink-0 overflow-hidden rounded-xl border-2 transition ${n === active ? 'border-gold-500' : 'border-transparent opacity-70 hover:opacity-100'}`}
                  >
                    <img src={src} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="max-w-md">
            <p className="text-[11px] tracking-[0.3em] text-gold-600 uppercase">Santhosh Shine Jewellery</p>
            <h1 className="mt-3 text-3xl leading-tight font-medium text-ink md:text-[2.6rem]">{name}</h1>
            {rating && <div className="mt-2 flex items-center gap-1 text-sm text-gold-500"><FiStar className="fill-gold-400" /> {rating.toFixed(1)}</div>}

            <div className="mt-6 flex flex-wrap items-baseline gap-3">
              <span className="text-2xl font-semibold text-gold-700">{formatPrice(salePrice ?? price)}</span>
              {salePrice && (
                <>
                  <span className="text-ink/40 line-through">{formatPrice(price)}</span>
                  <span className="rounded-full bg-gold-100 px-3 py-1 text-xs text-gold-700">Save {Math.round((1 - salePrice / price) * 100)}%</span>
                </>
              )}
            </div>
            <p className="mt-2 text-xs text-ink/55">Tax included. <span className="text-gold-700 underline underline-offset-2">Shipping</span> calculated at checkout.</p>

            <p className="mt-7 text-sm text-ink/70">Quantity</p>
            <div className="mt-2 inline-flex items-center rounded-full border border-gold-300 bg-white/70">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-5 py-3 text-gold-700" aria-label="Decrease"><FiMinus /></button>
              <span className="w-10 text-center">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-5 py-3 text-gold-700" aria-label="Increase"><FiPlus /></button>
            </div>

            <div className="mt-10 space-y-3">
              <button
                disabled={!inStock}
                onClick={() => add(product, qty)}
                className="flex w-full items-center justify-center gap-2 rounded-full border border-gold-500 bg-white/70 py-3.5 text-sm font-medium tracking-wider text-gold-700 uppercase transition hover:bg-gold-50 disabled:opacity-40"
              >
                <FiShoppingBag /> {inStock ? 'Add to cart' : 'Sold out'}
              </button>
              <button
                disabled={!inStock}
                onClick={() => navigate('/checkout', { state: { buyNow: { ...product, qty } } })}
                className="gold-btn w-full py-3.5 disabled:opacity-40"
              >
                Buy it now
              </button>
            </div>

            {description && <p className="mt-8 leading-relaxed text-ink/70">{description}</p>}
            {Object.keys(features).length > 0 && (
              <ul className="mt-8 space-y-3 text-[15px] text-ink/75">
                {Object.entries(features).map(([k, v]) => (
                  <li key={k}>
                    <span className="capitalize">{k.replace(/_/g, ' ')}</span> : {v}
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-8 flex items-center gap-2 border-t border-gold-100 pt-5 text-sm text-ink/60"><FiTruck className="text-gold-500" /> Dispatched within 2–3 business days</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14">
        <SectionTitle eyebrow="Reviews" title="Customer Reviews" />
        {/* items-start lets the form stick while the (taller) review list scrolls past it */}
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
          {/* left: review cards */}
          <div className="space-y-4">
            {reviewsLoading ? (
              [0, 1, 2].map((n) => (
                <div key={n} className="flex gap-4 rounded-2xl border border-gold-100 bg-white/90 p-6 shadow-sm" aria-hidden="true">
                  <div className="skeleton h-12 w-12 shrink-0 rounded-full" />
                  <div className="flex-1 space-y-3">
                    <div className="skeleton h-4 w-32 rounded" />
                    <div className="skeleton h-3 w-24 rounded" />
                    <div className="skeleton h-3 w-5/6 rounded" />
                  </div>
                </div>
              ))
            ) : reviewsError ? (
              <p className="rounded-2xl border border-red-100 bg-white/90 py-12 text-center text-sm text-red-600">{errorMessage(reviewsError)}</p>
            ) : reviews?.length ? (
              reviews.map((r) => <ReviewItem key={r.id} r={r} />)
            ) : (
              <div className="rounded-2xl border border-dashed border-gold-300 bg-white/70 px-6 py-14 text-center">
                <FaRegStar className="mx-auto text-3xl text-gold-300" />
                <p className="mt-3 font-display text-lg text-ink/80">{NO_DATA}</p>
                <p className="mt-1 text-sm text-ink/50">Be the first to share your experience with this piece.</p>
              </div>
            )}
          </div>

          {/* right: write a review – sticky on desktop while there are more reviews to scroll */}
          <div className="lg:sticky lg:top-28">
            <ReviewForm product={product} onDone={() => setReviewKey((k) => k + 1)} />
          </div>
        </div>
      </section>

      {related?.length > 1 && (
        <section className="mx-auto max-w-7xl px-4 py-12">
          <SectionTitle eyebrow="You may also like" title="Related Pieces" />
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
            {related.filter((p) => p.id !== product.id).slice(0, 4).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}
    </>
  )
}

const RATING_WORDS = ['', 'Poor', 'Fair', 'Good', 'Very good', 'Excellent']

const Stars = ({ value, className = '' }) => (
  <span className={`inline-flex gap-0.5 text-gold-400 ${className}`} aria-label={`${value} out of 5 stars`}>
    {Array.from({ length: 5 }, (_, n) => <FaStar key={n} className={n < Math.round(value) ? '' : 'text-gold-200'} />)}
  </span>
)

// One customer review: initial avatar, name, stars, date and comment
function ReviewItem({ r }) {
  const date = r.createdAt ? new Date(r.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : ''
  return (
    <figure className="relative rounded-2xl border border-gold-100 bg-white/95 p-6 shadow-sm transition hover:shadow-md">
      <span className="absolute top-3 right-5 font-display text-5xl leading-none text-gold-100" aria-hidden="true">“</span>
      <figcaption className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-gold-400 to-gold-700 font-display text-lg text-white uppercase shadow">
          {(r.name || '?').trim().charAt(0)}
        </span>
        <span className="min-w-0">
          <span className="block truncate font-medium text-ink">{r.name || 'Customer'}</span>
          <span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-ink/50">
            {r.rating > 0 && <Stars value={r.rating} className="text-sm" />}
            {date && <span>{date}</span>}
          </span>
        </span>
      </figcaption>
      <blockquote className="mt-4 leading-relaxed text-ink/75">{r.text}</blockquote>
    </figure>
  )
}

// "Write a Review" – the fields come from the BuildFree "reviewform" form.
// productId / productName are filled by the server from the product being viewed.
// The star rating is always shown; the picked number (1–5) is saved in the form's "StarRating" field.
const RATING_FIELD = 'StarRating'
const prettyLabel = (f) => (f.label || f.name).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase())

function ReviewForm({ product, onDone }) {
  const { data: fields, loading, error } = useApi(api.getReviewForm)
  const [rating, setRating] = useState(0) // stars picked: 1–5 (0 = none yet)
  const [hover, setHover] = useState(0)
  const [status, setStatus] = useState(null)
  const input = 'w-full rounded-xl border border-gold-200 bg-ivory/60 px-4 py-3 text-sm outline-none transition placeholder:text-ink/35 focus:border-gold-400 focus:bg-white focus:ring-2 focus:ring-gold-200'

  const textFields = fields?.filter((f) => f.name !== RATING_FIELD) ?? []
  // large box for the comment; "ReviewerName" etc. stay single-line
  const isLong = (f) => f.type === 'TEXTAREA' || /comment|message|feedback/i.test(f.name) || /^reviews?$/i.test(f.name)
  const fieldProps = (f) => ({
    name: f.name,
    required: f.required,
    placeholder: f.placeholder || prettyLabel(f),
    ...(f.type === 'EMAIL' || /email/i.test(f.name) ? { type: 'email', autoComplete: 'email' } : {}),
    ...(f.type === 'NUMBER' ? { inputMode: 'numeric' } : {}),
    ...(/name/i.test(f.name) ? { autoComplete: 'name' } : {}),
  })

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const values = Object.fromEntries(new FormData(form))
    if (!rating) return setStatus('Please select a star rating.')
    values[RATING_FIELD] = rating // stored as a number: 3 stars -> 3
    setStatus('sending')
    try {
      await api.submitReview({ productId: product.id, values })
      form.reset()
      setRating(0)
      setStatus('done')
      onDone()
    } catch (err) {
      setStatus(err.response?.data?.message ?? 'Could not submit review. Please try again.')
    }
  }

  // star rating picker – shown just before the comment field
  const ratingPicker = (
    <div>
      <span className="mb-1.5 block text-xs font-medium text-ink/60">Your rating *</span>
      <div className="flex items-center gap-3">
        <div className="flex gap-1 text-[26px] text-gold-400" role="radiogroup" aria-label="Star rating" onMouseLeave={() => setHover(0)}>
          {Array.from({ length: 5 }, (_, n) => (
            <button
              type="button"
              key={n}
              role="radio"
              aria-checked={rating === n + 1}
              aria-label={`${n + 1} star${n ? 's' : ''}`}
              onClick={() => setRating(n + 1)}
              onMouseEnter={() => setHover(n + 1)}
              className="transition hover:scale-110"
            >
              <FaStar className={n < (hover || rating) ? '' : 'text-gold-200'} />
            </button>
          ))}
        </div>
        <span className="text-sm font-medium text-gold-700">
          {RATING_WORDS[hover || rating] || <span className="font-normal text-ink/40">Tap to rate</span>}
        </span>
      </div>
    </div>
  )
  const ratingAt = textFields.findIndex(isLong) // put it before the comment (or last if there is none)

  return (
    <form onSubmit={submit} className="overflow-hidden rounded-2xl border border-gold-200 bg-white shadow-sm">
      <div className="border-b border-gold-100 bg-gradient-to-r from-gold-50 to-white px-6 py-4">
        <h3 className="flex items-center gap-2 font-display text-lg text-gold-700"><FiEdit3 /> Write a Review</h3>
        <p className="mt-0.5 line-clamp-1 text-xs text-ink/55">Share your experience with {product.name}</p>
      </div>

      <div className="space-y-4 p-6">
        {loading && [44, 44, 96].map((h, n) => <div key={n} className="skeleton rounded-xl" style={{ height: h }} aria-hidden="true" />)}

        {!loading && !textFields.length && (
          <p className={`text-sm ${error ? 'text-red-600' : 'text-ink/50'}`}>{error ? errorMessage(error) : NO_DATA}</p>
        )}


        {!loading &&
          textFields.map((f, i) => (
            <Fragment key={f.name}>
              {i === ratingAt && ratingPicker}
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-ink/60">{prettyLabel(f)}{f.required && ' *'}</span>
                {isLong(f) ? (
                  <textarea rows={4} className={`${input} resize-none`} {...fieldProps(f)} />
                ) : (
                  <input className={input} {...fieldProps(f)} />
                )}
              </label>
            </Fragment>
          ))}
        {!loading && textFields.length > 0 && ratingAt === -1 && ratingPicker}

        <button disabled={status === 'sending' || loading || !textFields.length} className="gold-btn w-full disabled:opacity-60">
          {status === 'sending' ? 'Submitting…' : <><FiSend /> Submit Review</>}
        </button>
        {status === 'done' && (
          <p className="flex items-center gap-2 rounded-xl bg-green-50 px-3 py-2 text-sm text-green-700"><FiCheckCircle /> Thank you! Your review has been submitted.</p>
        )}
        {status && !['sending', 'done'].includes(status) && <p className="rounded-xl bg-red-50 px-3 py-2 text-sm text-red-600">{status}</p>}
      </div>
    </form>
  )
}
