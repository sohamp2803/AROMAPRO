import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  Clock,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { images } from '../data/products.js'

const contactChannels = [
  {
    icon: Mail,
    title: 'Email Us',
    description: 'For product advice, orders, or trade enquiries.',
    value: 'support@aromapro.com.au',
    href: 'mailto:support@aromapro.com.au',
  },
  {
    icon: Phone,
    title: 'Call Us',
    description: 'Speak directly with our Melbourne team.',
    value: '+61 3 9000 0000',
    href: 'tel:+61390000000',
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    description: 'Waterless cold-air scenting studio & dispatch.',
    value: 'Melbourne, VIC · Australia',
  },
  {
    icon: Clock,
    title: 'Support Hours',
    description: 'Fast responses within one business day.',
    value: 'Mon – Sat · 9:00 AM – 6:00 PM AEST',
  },
]

const supportHighlights = [
  {
    icon: MessageCircle,
    title: 'Personalised Scent Advice',
    description:
      'Not sure which diffuser or fragrance oil suits your room size? Tell us your space and preferred notes.',
  },
  {
    icon: Building2,
    title: 'Commercial & Wholesale',
    description:
      'Tailored HVAC and standalone scenting plans for hotels, retail flagships, gyms, and corporate offices.',
  },
  {
    icon: Headphones,
    title: 'Order & Warranty Support',
    description:
      'Need help with tracking, diffuser setup, or oil refills? Our local support team is ready to assist.',
  },
]

const faqs = [
  {
    question: 'How quickly will I hear back after submitting the form?',
    answer:
      'Our Melbourne-based support team responds to all residential and commercial enquiries within 1 business day (Monday to Saturday).',
  },
  {
    question: 'Can I book a commercial scenting consultation?',
    answer:
      'Yes. Select "Commercial Scenting" in the form above and share your venue type and approximate square meterage. We will recommend the right unit and fragrance profile.',
  },
  {
    question: 'Do you offer fragrance oil samples before ordering full bottles?',
    answer:
      'Yes — our Oils Sample Kit lets you experience our signature hotel-inspired blends at home before committing to larger refill bottles.',
  },
  {
    question: 'Where do you ship from and how long does delivery take?',
    answer:
      'All orders dispatch from our Australian warehouse. Express metro delivery typically arrives within 1–3 business days.',
  },
]

function getInputClass(hasError) {
  return `w-full border bg-white px-3.5 py-3 text-sm text-black outline-none transition placeholder:text-neutral-400 ${
    hasError
      ? 'border-rose-600 focus:border-rose-600'
      : 'border-neutral-300 focus:border-black'
  }`
}

function FieldError({ error }) {
  if (!error) return null
  return (
    <p className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
      {error.message}
    </p>
  )
}

function Contact() {
  const [submittedDetails, setSubmittedDetails] = useState(null)
  const [openFaq, setOpenFaq] = useState(0)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: 'onTouched',
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      subject: 'Product Enquiry',
      company: '',
      message: '',
    },
  })

  function onSubmit(data) {
    setSubmittedDetails({
      name: data.name.trim(),
      email: data.email.trim(),
      subject: data.subject,
    })
    reset()
  }

  return (
    <main className="min-h-[65vh] bg-white text-black">
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden bg-black px-4 py-16 text-white sm:px-8 sm:py-24 lg:px-12">
        <img
          alt="AromaPro luxury scented interior"
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
          src={images.hero}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/65 to-black/30"
        />

        <div className="mx-auto max-w-360">
          <span className="inline-flex items-center gap-2 bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
            Contact AromaPro
          </span>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold uppercase leading-[0.98] tracking-[-0.03em] sm:text-6xl">
            Let&apos;s Start A Conversation.
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-neutral-200 sm:text-base">
            Questions about cold-air diffusers, signature fragrance oils, or commercial scenting? Our Australian team is here to help you craft the right atmosphere.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
              href="#contact-form"
            >
              Send An Enquiry <ArrowRight size={15} />
            </a>
            <Link
              className="inline-flex items-center gap-2 border border-white/40 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white/10"
              to="/commercial"
            >
              Commercial Scenting
            </Link>
          </div>
        </div>
      </section>

      {/* CONTACT CHANNELS */}
      <section className="mx-auto max-w-360 px-4 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-neutral-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
              Direct Channels
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
              We&apos;d Love To Hear From You
            </h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-neutral-600">
            Whether you&apos;re scenting a bedroom or a multi-floor hotel lobby, reach us through the channel that suits you best.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {contactChannels.map((channel) => {
            const Icon = channel.icon
            return (
              <div
                className="flex flex-col justify-between border border-neutral-200 bg-neutral-50 p-6 transition hover:border-black"
                key={channel.title}
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center bg-black text-white">
                    <Icon size={18} strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-[-0.02em] text-black">
                    {channel.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-5 text-neutral-600">
                    {channel.description}
                  </p>
                </div>

                <div className="mt-5 border-t border-neutral-200 pt-4">
                  {channel.href ? (
                    <a
                      className="text-xs font-bold uppercase tracking-[0.08em] text-black underline-offset-4 transition hover:underline"
                      href={channel.href}
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <span className="text-xs font-bold uppercase tracking-[0.08em] text-black">
                      {channel.value}
                    </span>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-14 sm:py-20" id="contact-form">
        <div className="mx-auto grid max-w-360 gap-10 px-4 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-12">
          <div className="flex flex-col justify-between">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
                Get In Touch
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase leading-[1.04] tracking-[-0.03em] text-black sm:text-4xl">
                Make Every Space Memorable.
              </h2>
              <p className="mt-4 text-sm leading-6 text-neutral-600">
                Share your question, order number, or project brief. Our fragrance specialists will get back to you with tailored recommendations.
              </p>

              <div className="mt-8 space-y-5">
                {supportHighlights.map((item) => {
                  const Icon = item.icon
                  return (
                    <div className="flex items-start gap-4" key={item.title}>
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-neutral-300 bg-white text-black">
                        <Icon size={17} strokeWidth={1.8} />
                      </div>
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-black">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-5 text-neutral-600">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mt-10 border border-neutral-200 bg-white p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-neutral-500">
                Quick Tip
              </p>
              <p className="mt-1.5 text-xs leading-5 text-neutral-700">
                Looking to sample multiple blends first?{' '}
                <Link className="font-bold text-black underline underline-offset-4" to="/products/oils-sample-kit">
                  Explore the Oils Sample Kit
                </Link>{' '}
                or browse our{' '}
                <Link className="font-bold text-black underline underline-offset-4" to="/diffusers">
                  Cold-Air Diffusers
                </Link>
                .
              </p>
            </div>
          </div>

          <div className="border border-neutral-200 bg-white p-6 sm:p-10">
            <div className="mb-6 border-b border-neutral-200 pb-5">
              <h3 className="font-display text-2xl font-bold uppercase tracking-[-0.02em] text-black">
                Send Us A Message
              </h3>
              <p className="mt-1 text-xs text-neutral-600">
                Fields marked with * are required.
              </p>
            </div>

            {submittedDetails && (
              <div
                className="mb-6 flex items-start gap-3 border border-emerald-300 bg-emerald-50 p-4 text-emerald-950"
                role="status"
              >
                <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-700" size={18} />
                <div className="text-xs leading-5">
                  <p className="font-bold uppercase tracking-[0.08em]">
                    Enquiry Received
                  </p>
                  <p className="mt-1">
                    Thank you, {submittedDetails.name}. We&apos;ve logged your{' '}
                    <span className="font-semibold">{submittedDetails.subject}</span> message and will reply to{' '}
                    <span className="font-semibold">{submittedDetails.email}</span> within 1 business day.
                  </p>
                </div>
              </div>
            )}

            <form className="space-y-5" noValidate onSubmit={handleSubmit(onSubmit)}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="contact-name"
                  >
                    Full Name *
                  </label>
                  <input
                    aria-invalid={Boolean(errors.name)}
                    className={getInputClass(errors.name)}
                    id="contact-name"
                    placeholder="Alex Morgan"
                    type="text"
                    {...register('name', {
                      required: 'Full name is required',
                      minLength: {
                        value: 2,
                        message: 'Full name must be at least 2 characters',
                      },
                    })}
                  />
                  <FieldError error={errors.name} />
                </div>

                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="contact-email"
                  >
                    Email Address *
                  </label>
                  <input
                    aria-invalid={Boolean(errors.email)}
                    className={getInputClass(errors.email)}
                    id="contact-email"
                    placeholder="you@example.com"
                    type="email"
                    {...register('email', {
                      required: 'Email address is required',
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Enter a valid email address',
                      },
                    })}
                  />
                  <FieldError error={errors.email} />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="contact-phone"
                  >
                    Phone Number <span className="font-normal text-neutral-500">(Optional)</span>
                  </label>
                  <input
                    aria-invalid={Boolean(errors.phone)}
                    className={getInputClass(errors.phone)}
                    id="contact-phone"
                    placeholder="+61 400 000 000"
                    type="tel"
                    {...register('phone', {
                      validate: (value) => {
                        const trimmed = value.trim()
                        if (!trimmed) return true
                        const digits = trimmed.replace(/\D/g, '')
                        return digits.length >= 8 && digits.length <= 15
                          ? true
                          : 'Enter a valid phone number (8–15 digits)'
                      },
                    })}
                  />
                  <FieldError error={errors.phone} />
                </div>

                <div>
                  <label
                    className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                    htmlFor="contact-subject"
                  >
                    Enquiry Topic *
                  </label>
                  <select
                    aria-invalid={Boolean(errors.subject)}
                    className={getInputClass(errors.subject)}
                    id="contact-subject"
                    {...register('subject', {
                      required: 'Please select an enquiry topic',
                    })}
                  >
                    <option value="Product Enquiry">Product Enquiry</option>
                    <option value="Order Support">Order Support</option>
                    <option value="Commercial Scenting">Commercial Scenting</option>
                    <option value="Wholesale & Trade">Wholesale &amp; Trade</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Other">Other</option>
                  </select>
                  <FieldError error={errors.subject} />
                </div>
              </div>

              <div>
                <label
                  className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                  htmlFor="contact-company"
                >
                  Company / Space Size <span className="font-normal text-neutral-500">(Optional)</span>
                </label>
                <input
                  aria-invalid={Boolean(errors.company)}
                  className={getInputClass(errors.company)}
                  id="contact-company"
                  placeholder="e.g. Boutique Hotel · 250 sqm lobby"
                  type="text"
                  {...register('company', {
                    validate: (value) => {
                      const trimmed = value.trim()
                      if (!trimmed) return true
                      return trimmed.length >= 2
                        ? true
                        : 'Company or space size must be at least 2 characters'
                    },
                  })}
                />
                <FieldError error={errors.company} />
              </div>

              <div>
                <label
                  className="mb-2 block text-[11px] font-bold uppercase tracking-[0.14em] text-black"
                  htmlFor="contact-message"
                >
                  Your Message *
                </label>
                <textarea
                  aria-invalid={Boolean(errors.message)}
                  className={`${getInputClass(errors.message)} min-h-32 resize-y`}
                  id="contact-message"
                  placeholder="Tell us how we can help you..."
                  rows={5}
                  {...register('message', {
                    required: 'Message is required',
                    minLength: {
                      value: 10,
                      message: 'Please enter at least 10 characters',
                    },
                  })}
                />
                <FieldError error={errors.message} />
              </div>

              <button
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-black px-6 py-4 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:bg-neutral-800"
                type="submit"
              >
                Send Message <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="mx-auto max-w-360 px-4 py-14 sm:px-8 lg:px-12 lg:py-18">
        <div className="mb-8">
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-neutral-500">
            Common Questions
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-[-0.03em] text-black sm:text-4xl">
            Frequently Asked
          </h2>
        </div>

        <div className="divide-y divide-neutral-200 border-y border-neutral-200">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index
            return (
              <div key={faq.question}>
                <button
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left"
                  onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  type="button"
                >
                  <span className="text-sm font-bold uppercase tracking-[0.06em] text-black sm:text-base">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`shrink-0 text-neutral-500 transition-transform ${isOpen ? 'rotate-180 text-black' : ''}`}
                    size={18}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 pr-8 text-sm leading-6 text-neutral-600">
                    {faq.answer}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* COMMERCIAL CTA BANNER */}
      <section className="bg-black px-4 py-16 text-center text-white sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl">
          <span className="inline-block bg-white px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-black">
            For Businesses
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold uppercase leading-[1.02] tracking-[-0.03em] sm:text-5xl">
            Looking For Commercial Scenting Solutions?
          </h2>
          <p className="mt-4 text-sm leading-6 text-neutral-300">
            Elevate your brand experience with programmable cold-air scenting for hotels, offices, retail spaces, gyms, and hospitality venues across Australia.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              className="inline-flex items-center gap-2 bg-white px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-black transition hover:bg-neutral-200"
              to="/commercial"
            >
              Explore Commercial Systems <ArrowRight size={15} />
            </Link>
            <a
              className="inline-flex items-center gap-2 border border-white/40 px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition hover:border-white hover:bg-white/10"
              href="#contact-form"
            >
              Request A Quote
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

export default Contact
