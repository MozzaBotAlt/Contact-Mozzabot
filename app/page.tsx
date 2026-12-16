import { ArrowDown, ArrowUpRight, Clock3, Mail, MessageCircle } from 'lucide-react'
import { ContactForm } from '@/components/contact-form'

export default function Page() {
  const companyName = 'MozzaBot'
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() || '231046@langkawi.mrsm.edu.my'
  const availability = process.env.NEXT_PUBLIC_AVAILABILITY?.trim() || 'All day Asar until Isyak Inshaallah'
  const replyTime = process.env.NEXT_PUBLIC_REPLY_TIME?.trim() || 'Replies Inshaallah'
  const contactPhone = process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim()

  return (
    <main className="dark min-h-screen overflow-hidden bg-[#080f1d] text-[#f2f5ff]">
      <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W784S862"></script>
      <script>
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
      </script>
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[34rem] bg-[radial-gradient(ellipse_at_50%_30%,rgba(48,101,190,0.2),transparent_65%)]" aria-hidden="true" />
      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-7 sm:px-10 lg:px-16 lg:py-10">
        <header className="flex items-center justify-between">
          <a href="https://mozzabot.vercel.app" className="flex items-center gap-3" aria-label={`${companyName} home`}>
            <span className="intro-brand-mark" aria-hidden="true">{companyName.charAt(0).toUpperCase()}</span>
            <span className="text-base font-semibold tracking-[-0.04em]">{companyName}</span>
          </a>
          <a href={`mailto:${contactEmail}`} className="hidden items-center gap-2 text-sm text-white/60 transition-colors hover:text-white sm:flex"><Mail className="size-4 text-[#8db4ff]" aria-hidden="true" />{contactEmail}</a>
        </header>

        <section id="top" className="grid flex-1 items-center gap-14 py-16 lg:grid-cols-[1fr_0.78fr] lg:gap-24 lg:py-24">
          <div className="intro-arrive max-w-2xl">
            <p className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#a9c5ff]">
              <span className="size-1.5 rounded-full bg-[#8db4ff]" aria-hidden="true" />
              Independent digital studio
            </p>
            <h1 className="text-balance text-5xl font-semibold leading-[1.04] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
              Have an idea?
              <span className="mt-2 block text-[#8db4ff]">Let&apos;s make it matter.</span>
            </h1>
            <p className="mt-7 max-w-xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
              We design and build useful websites, software, and digital products for learning and communities. Tell us what you&apos;re thinking.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <a href="#contact" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#8db4ff] px-6 text-sm font-semibold text-[#080f1d] transition-transform hover:-translate-y-0.5">
                Let&apos;s talk <ArrowDown className="size-4" aria-hidden="true" />
              </a>
              <span className="text-xs font-medium uppercase tracking-[0.16em] text-white/40">Ideas in motion · Built with purpose</span>
            </div>
          </div>

          <section id="contact" aria-labelledby="form-title" className="rounded-3xl border border-white/10 bg-white/[0.045] p-6 shadow-[0_24px_100px_-40px_rgba(70,125,230,0.4)] backdrop-blur-sm sm:p-9">
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#a9c5ff]">Start a conversation</p>
                <h2 id="form-title" className="text-2xl font-semibold tracking-tight">Tell us about it.</h2>
                <p className="mt-2 text-sm text-white/55">A first note is all it takes. All fields are required.</p>
              </div>
              <ArrowUpRight className="mt-1 size-5 text-[#8db4ff]" aria-hidden="true" />
            </div>
            <ContactForm contactEmail={contactEmail} />
          </section>
        </section>

        <section aria-label="Contact details" className="grid gap-4 border-t border-white/10 py-6 text-sm text-white/60 sm:grid-cols-2 lg:grid-cols-3">
          <div className="flex items-center gap-3"><Clock3 className="size-4 text-[#8db4ff]" aria-hidden="true" /><span>{availability}</span></div>
          <div className="flex items-center gap-3"><MessageCircle className="size-4 text-[#8db4ff]" aria-hidden="true" /><span>{replyTime}</span></div>
          {contactPhone && <div className="flex items-center gap-3"><Mail className="size-4 text-[#8db4ff]" aria-hidden="true" /><a href={`tel:${contactPhone.replace(/[^\d+]/g, '')}`} className="transition-colors hover:text-white">{contactPhone}</a></div>}
        </section>

        <footer className="flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2023 {companyName}</span>
          <span>Good work starts with a good question.</span>
        </footer>
      </div>
    </main>
  )
}
