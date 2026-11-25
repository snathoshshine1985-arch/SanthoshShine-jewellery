import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiHeart,
  FiMail,
  FiMapPin,
  FiMessageCircle,
  FiPhone,
  FiScissors,
  FiStar,
  FiUsers,
} from 'react-icons/fi'
import logo from '../assets/logo.jpg'
import marble from '../assets/marble.png'
import SectionTitle from '../components/SectionTitle'
import { BUSINESS } from '../data/business'

// Portfolio landing page (/landingpage) for Santhosh Shine – makeup artist & fashion designer.
// Has its own header and footer, separate from the jewellery shop layout.
// Photos are free stock images from Unsplash (free to use, no attribution required) – swap in your own work anytime.

const photo = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

const heroImages = [
  { src: photo('1610173827043-9db50e0d8ef9'), alt: 'Bride in red bridal look with henna' },
  { src: photo('1600685890506-593fdf55949b'), alt: 'Bride in traditional red attire with veil' },
  { src: photo('1631549423034-ceb712f24ab2'), alt: 'Bridal hairstyle with red rose' },
]

const services = [
  {
    icon: FiHeart,
    title: 'Bridal Makeup',
    image: photo('1600685890506-593fdf55949b'),
    text: 'Flawless, long-lasting looks for your wedding, reception and engagement – made to suit your skin, outfit and style.',
    includes: ['HD & airbrush finish', 'Trial session on request', 'Reception & engagement looks'],
  },
  {
    icon: FiScissors,
    title: 'Fashion & Costume Design',
    image: photo('1753162658718-0e1bfc465ea8'),
    text: 'Custom bridal blouses, lehengas and occasion wear designed around you – from first sketch to final fitting.',
    includes: ['Personal design consultation', 'Made to your measurements', 'Fittings & alterations'],
  },
  {
    icon: FiStar,
    title: 'Hairstyling & Draping',
    image: photo('1631549423034-ceb712f24ab2'),
    text: 'Traditional and modern bridal hairstyles with flowers and accessories, plus neat, comfortable saree draping.',
    includes: ['Bridal buns, braids & curls', 'Flower & hair accessory setting', 'Saree & dupatta draping'],
  },
]

const gallery = [
  { src: photo('1610047614301-13c63f00c032', 700), alt: 'Bride in red and gold saree', tag: 'Bridal Makeup' },
  { src: photo('1753164597585-6d42636ea099', 700), alt: 'Fashion sketches pinned on a board', tag: 'Fashion Design' },
  { src: photo('1588842867976-fd084ca2c87b', 700), alt: 'Bride with floral hair and gold crown', tag: 'Hair & Draping' },
  { src: photo('1684868268327-7e5590bcfbd6', 700), alt: 'Bride in red and gold outfit', tag: 'Bridal Makeup' },
  { src: photo('1570212773364-e30cd076539e', 700), alt: 'Bride in wedding saree looking down', tag: 'Hair & Draping' },
  { src: photo('1753162660536-20b4e256b24d', 700), alt: 'Designer arranging sketches in the studio', tag: 'Fashion Design' },
  { src: photo('1617633150878-7df1d12a9a57', 700), alt: 'Bride in red and gold sari', tag: 'Bridal Makeup' },
  { src: photo('1587271598589-3f91d0872f66', 700), alt: 'Bride in red and gold traditional dress', tag: 'Hair & Draping' },
  { src: photo('1677691257363-eebd2abeafec', 700), alt: 'Bride in red bridal outfit', tag: 'Bridal Makeup' },
]
const galleryTags = ['All', 'Bridal Makeup', 'Fashion Design', 'Hair & Draping']

function TopBar() {
  return (
    <header className="sticky top-0 z-40 border-b border-gold-200/60 bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <a href="#top" className="flex items-center gap-3">
          <img src={logo} alt="Santhosh Shine" className="h-12 w-12 rounded-full ring-1 ring-gold-300" />
          <div className="hidden leading-tight whitespace-nowrap sm:block">
            <p className="gold-text font-display text-lg font-bold tracking-wider">SANTHOSH SHINE</p>
            <p className="font-display text-[10px] tracking-[0.3em] text-gold-600">MAKEUP & DESIGN</p>
          </div>
        </a>
        <nav className="hidden gap-7 text-sm tracking-wide text-ink/80 lg:flex">
          <a href="#about" className="hover:text-gold-600">About</a>
          <a href="#services" className="hover:text-gold-600">Services</a>
          <a href="#portfolio" className="hover:text-gold-600">Portfolio</a>
          <a href="#booking" className="hover:text-gold-600">Booking</a>
          <a href="#contact" className="hover:text-gold-600">Contact</a>
        </nav>
        <a href="#contact" className="gold-btn px-5 py-2.5">Book Now</a>
      </div>
    </header>
  )
}

function Hero() {
  const [i, setI] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setI((n) => (n + 1) % heroImages.length), 5000)
    return () => clearInterval(t)
  }, [])

  return (
    <section id="top" className="relative overflow-hidden" style={{ backgroundImage: `url(${marble})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
      <div className="absolute inset-0 bg-gradient-to-br from-ivory/95 via-ivory/85 to-cream/70" />
      <div className="absolute top-1/2 right-[10%] h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-gold-200/40 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
        <div className="animate-[fadeUp_.7s_ease] text-center md:text-left">
          <p className="inline-flex items-center gap-3 text-xs tracking-[0.35em] text-gold-600 uppercase">
            <span className="h-px w-8 bg-gold-400" /> Makeup Artist & Fashion Designer
          </p>
          <h1 className="mt-5 text-4xl leading-[1.15] font-bold md:text-6xl">
            <span className="gold-text">Beauty Crafted</span>
            <br />
            <span className="text-ink">for Your Big Day</span>
          </h1>
          <p className="mx-auto mt-6 max-w-md text-ink/65 md:mx-0">
            Bridal makeup, custom outfits, hairstyling and draping – one artist for your complete look, from the first sketch to the final touch.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a href="#portfolio" className="gold-btn">View Portfolio</a>
            <a href="#contact" className="inline-flex items-center rounded-full border border-gold-500 bg-white/60 px-6 py-3 text-sm tracking-wider text-gold-700 uppercase hover:bg-gold-50">
              Book a Session
            </a>
          </div>
        </div>

        {/* temple-arch frame with crossfading photos */}
        <div className="relative mx-auto mb-8 w-full max-w-sm">
          <div className="absolute -inset-4 rounded-t-full border border-gold-300/80" />
          <div className="absolute -inset-2 rounded-t-full border border-gold-200/60" />
          <span className="absolute -top-8 left-1/2 -translate-x-1/2 text-3xl text-gold-500">✦</span>
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full bg-cream shadow-2xl shadow-gold-900/15">
            {heroImages.map((img, n) => (
              <img
                key={img.src}
                src={img.src}
                alt={img.alt}
                fetchPriority={n === 0 ? 'high' : 'low'}
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-1000 ${
                  n === i ? 'scale-100 opacity-100' : 'pointer-events-none scale-105 opacity-0'
                }`}
              />
            ))}
          </div>
          <div className="absolute -bottom-10 left-1/2 flex -translate-x-1/2 gap-2">
            {heroImages.map((img, n) => (
              <button
                key={img.src}
                onClick={() => setI(n)}
                aria-label={`Show ${img.alt}`}
                className={`h-2 rounded-full transition-all ${n === i ? 'w-7 bg-gold-500' : 'w-2 bg-gold-300 hover:bg-gold-400'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function About() {
  const values = [
    [FiHeart, 'Bridal Specialist', 'South Indian and North Indian bridal looks that photograph beautifully and last all day.'],
    [FiScissors, 'Designer & Artist in One', 'Your outfit, makeup and hair are planned together, so the whole look feels complete.'],
    [FiMapPin, 'On-Location Service', 'I come to your home, hall or venue – stress-free getting ready on your special day.'],
  ]
  return (
    <section id="about" className="scroll-mt-20 mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 md:grid-cols-2">
      <div className="relative mx-auto w-full max-w-md">
        <div className="absolute -inset-3 rounded-[2rem] border border-gold-300/70" />
        <div className="relative aspect-square overflow-hidden rounded-[1.75rem] shadow-xl">
          <img src={photo('1636023730877-233b9237d4ec')} alt="Makeup artist at work" loading="lazy" className="h-full w-full object-cover" />
        </div>
      </div>

      <div>
        <p className="text-xs tracking-[0.35em] text-gold-600 uppercase">About Me</p>
        <h2 className="gold-text mt-3 text-3xl font-semibold md:text-4xl">Your Look, Thoughtfully Designed</h2>
        <p className="mt-5 leading-relaxed text-ink/70">
          I'm Santhosh Shine, a makeup artist and fashion designer from Nedunkundram, Chennai. I help brides and
          families look and feel their best – designing outfits that fit beautifully and creating makeup and hairstyles
          that bring out your natural glow.
        </p>
        <ul className="mt-8 space-y-5">
          {values.map(([Icon, title, text]) => (
            <li key={title} className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold-100 text-lg text-gold-700"><Icon /></span>
              <span>
                <span className="block font-medium">{title}</span>
                <span className="text-sm text-ink/60">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section id="services" className="scroll-mt-20 relative py-20" style={{ backgroundImage: `url(${marble})`, backgroundSize: 'cover' }}>
      <div className="absolute inset-0 bg-cream/85" />
      <div className="relative mx-auto max-w-7xl px-4">
        <SectionTitle eyebrow="What I Do" title="Services">
          Everything you need for a complete, picture-perfect look.
        </SectionTitle>
        <div className="grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, image, text, includes }) => (
            <article key={title} className="group overflow-hidden rounded-2xl border border-gold-100 bg-white/95 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={image} alt={title} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <span className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-full bg-white/95 text-xl text-gold-600 shadow">
                  <Icon />
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{text}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-ink/75">
                  {includes.map((x) => (
                    <li key={x} className="flex items-center gap-2"><FiCheckCircle className="shrink-0 text-gold-500" /> {x}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Portfolio() {
  const [tag, setTag] = useState('All')
  const shown = gallery.filter((g) => tag === 'All' || g.tag === tag)
  return (
    <section id="portfolio" className="scroll-mt-20 mx-auto max-w-7xl px-4 py-20">
      <SectionTitle eyebrow="Portfolio" title="Recent Work">
        A glimpse of bridal looks, designs and styling I love creating.
      </SectionTitle>
      <div className="no-scrollbar mb-8 flex gap-2 overflow-x-auto sm:justify-center">
        {galleryTags.map((t) => (
          <button
            key={t}
            onClick={() => setTag(t)}
            className={`shrink-0 rounded-full px-5 py-2 text-sm transition ${t === tag ? 'gold-btn py-2' : 'border border-gold-300 bg-white/70 text-gold-700 hover:bg-gold-50'}`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="columns-2 gap-4 md:columns-3 md:gap-6">
        {shown.map((g) => (
          <figure key={g.src} className="group relative mb-4 break-inside-avoid overflow-hidden rounded-2xl border border-gold-100 shadow-sm md:mb-6">
            <img src={g.src} alt={g.alt} loading="lazy" className="w-full object-cover transition duration-700 group-hover:scale-105" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4 text-sm text-white opacity-0 transition group-hover:opacity-100">
              <span className="block text-[10px] tracking-[0.25em] text-gold-200 uppercase">{g.tag}</span>
              {g.alt}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function Booking() {
  const steps = [
    [FiMessageCircle, 'Enquire', 'Call or email with your event date, venue and the services you need.'],
    [FiUsers, 'Consult & Trial', 'We discuss your style, outfit and skin – with a trial look on request.'],
    [FiCalendar, 'Confirm', 'Pay the booking advance to block your date. Outfit fittings are scheduled.'],
    [FiStar, 'Your Big Day', 'I arrive on time, ready to create your complete look, stress-free.'],
  ]
  return (
    <section id="booking" className="scroll-mt-20 mx-auto max-w-7xl px-4 pb-20">
      <SectionTitle eyebrow="How It Works" title="Booking Made Simple" />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([Icon, title, text], n) => (
          <div key={title} className="relative rounded-2xl border border-gold-100 bg-white/90 p-7 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <span className="absolute top-4 left-5 font-display text-sm text-gold-300">0{n + 1}</span>
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold-200 bg-gold-50 text-2xl text-gold-600">
              <Icon />
            </span>
            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/65">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function ContactFooter() {
  const contact = [
    [FiMapPin, BUSINESS.address, null],
    [FiPhone, BUSINESS.phone, `tel:${BUSINESS.phone.replace(/[^\d+]/g, '')}`],
    [FiMail, BUSINESS.email, `mailto:${BUSINESS.email}`],
    [FiClock, BUSINESS.hours, null],
  ]
  const policyLinks = [
    ['privacy', 'Privacy Policy'],
    ['terms', 'Terms & Conditions'],
    ['refund', 'Cancellation & Refund'],
    ['contact', 'Contact Us'],
  ]
  return (
    <footer id="contact" className="scroll-mt-20 bg-ink text-gold-100/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-4">
            <img src={logo} alt="" className="h-20 w-20 rounded-full ring-2 ring-gold-400" />
            <div className="leading-tight">
              <p className="font-display text-xl font-semibold tracking-wider text-gold-300">SANTHOSH SHINE</p>
              <p className="font-display text-xs tracking-[0.3em] text-gold-400/80">MAKEUP & DESIGN</p>
            </div>
          </div>
          <p className="mt-5 text-sm leading-relaxed">Bridal makeup, fashion design, hairstyling and draping – your complete look, crafted with care.</p>
          <a href={`tel:${BUSINESS.phone.replace(/[^\d+]/g, '')}`} className="gold-btn mt-6"><FiPhone /> Call to Book</a>
        </div>

        <div>
          <h4 className="mb-5 font-display text-lg text-gold-300">Contact</h4>
          <ul className="space-y-4 text-sm">
            {contact.map(([Icon, text, href]) => (
              <li key={text} className="flex gap-3">
                <Icon className="mt-0.5 shrink-0 text-gold-300" />
                {href ? <a href={href} className="hover:text-gold-300">{text}</a> : <span>{text}</span>}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-5 font-display text-lg text-gold-300">Policies</h4>
          <ul className="space-y-3 text-sm">
            {policyLinks.map(([tab, label]) => (
              <li key={tab}><Link to={`/portfolio-policies?tab=${tab}`} className="hover:text-gold-300">{label}</Link></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs">
        © {new Date().getFullYear()} Santhosh Shine. All rights reserved.
      </p>
    </footer>
  )
}

export default function LandingPage() {
  // smooth scrolling for the in-page links, only while this page is open
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth'
    return () => {
      document.documentElement.style.scrollBehavior = ''
    }
  }, [])

  return (
    <>
      <TopBar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Booking />
      <ContactFooter />
    </>
  )
}
