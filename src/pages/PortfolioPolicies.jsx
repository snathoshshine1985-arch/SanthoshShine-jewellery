import { Link } from 'react-router-dom'
import { FiArrowLeft } from 'react-icons/fi'
import logo from '../assets/logo.jpg'
import { BUSINESS } from '../data/business'
import { PolicyTabs } from './Policies'

// Policies for the makeup & fashion design portfolio (/portfolio-policies).
// The jewellery shop keeps its own policies at /policies.
// Short and simple: one heading + one line each
const policies = [
  {
    id: 'privacy',
    title: 'Privacy Policy',
    sections: [
      { h: 'Data Collection', p: 'We collect only basic details like your name, phone number, email, event date, venue and outfit measurements.' },
      { h: 'Data Usage', p: 'Your details are used only to plan and manage your booking or design order.' },
      { h: 'Photos of Your Look', p: 'We share photos of our work on our portfolio or social media only with your permission. Ask us anytime to remove them.' },
      { h: 'Data Security', p: 'We keep your personal information safe and secure. We never sell or share it with others.' },
      { h: 'Your Choice', p: `You can ask us to update or delete your details anytime by writing to ${BUSINESS.email}.` },
    ],
  },
  {
    id: 'terms',
    title: 'Terms & Conditions',
    sections: [
      { h: 'Booking Confirmation', p: 'Your booking is confirmed only after the advance payment is received.' },
      { h: 'Services', p: 'Bridal makeup, hairstyling, saree draping and fashion design are provided as agreed at the time of booking.' },
      { h: 'Skin & Allergies', p: 'Please tell us about any skin allergies or sensitivities before the session. A patch test can be done on request.' },
      { h: 'Timing', p: 'Please be ready at the agreed time. Delays from the client side may shorten the session time.' },
      { h: 'Travel', p: 'For events outside our location, travel and stay charges are extra and shared with you before booking.' },
      { h: 'Custom Outfits', p: 'Outfits are made to the measurements you share. Minor alterations are done free within 7 days of delivery.' },
    ],
  },
  {
    id: 'refund',
    title: 'Cancellation & Refund',
    sections: [
      { h: 'Advance Payment', p: 'The booking advance is non-refundable, as the date is blocked only for you.' },
      { h: 'Change of Date', p: 'If you inform us at least 7 days before the event, your advance can be moved to a new date once, subject to availability.' },
      { h: 'Late Cancellation', p: 'Cancellations made within 7 days of the event are not eligible for a refund or date change.' },
      { h: 'Cancellation by Us', p: 'If we cancel for any reason, we will give a full refund or arrange a trusted replacement artist.' },
      { h: 'Custom Outfits', p: 'Design orders cannot be cancelled once fabric cutting or stitching has started.' },
      { h: 'Payment Issues', p: 'If there is a payment issue, contact us and we will help resolve it.' },
    ],
  },
  {
    id: 'contact',
    title: 'Contact Us',
    sections: [
      { h: 'Name', p: 'Santhosh Shine – Makeup Artist & Fashion Designer' },
      { h: 'Address', p: BUSINESS.address },
      { h: 'Phone', p: BUSINESS.phone },
      { h: 'Email', p: BUSINESS.email },
      { h: 'Working Hours', p: BUSINESS.hours },
    ],
  },
]

export default function PortfolioPolicies() {
  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gold-200/60 bg-ivory/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="Santhosh Shine" className="h-12 w-12 rounded-full ring-1 ring-gold-300" />
            <div className="hidden leading-tight whitespace-nowrap sm:block">
              <p className="gold-text font-display text-lg font-bold tracking-wider">SANTHOSH SHINE</p>
              <p className="font-display text-[10px] tracking-[0.3em] text-gold-600">MAKEUP & DESIGN</p>
            </div>
          </Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-gold-700 hover:text-gold-600">
            <FiArrowLeft /> Back to portfolio
          </Link>
        </div>
      </header>
      <PolicyTabs policies={policies} basePath="/portfolio-policies" />
      <p className="mt-8 border-t border-gold-100 py-6 text-center text-xs text-ink/50">
        © {new Date().getFullYear()} Santhosh Shine. All rights reserved.
      </p>
    </>
  )
}
