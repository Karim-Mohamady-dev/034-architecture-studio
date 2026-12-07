import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { en, ar } from './i18n'

type Lang = 'en' | 'ar'
const SLUG = '034-architecture-studio'
const LANG_KEY = `lang-${SLUG}`
const COOKIE_KEY = `cookie-${SLUG}`

function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      (entries) => { if (entries[0].isIntersecting) { setSeen(true); obs.disconnect() } },
      { threshold: 0.08, rootMargin: '0px 0px -60px 0px' },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(LANG_KEY) : null
    return stored === 'ar' ? 'ar' : 'en'
  })
  const [menu, setMenu] = useState(false)
  const [legal, setLegal] = useState<null | 'privacy' | 'terms'>(null)
  const [cookie, setCookie] = useState(() => {
    const stored = typeof localStorage !== 'undefined' ? localStorage.getItem(COOKIE_KEY) : null
    return stored !== '1'
  })
  const t = lang === 'en' ? en : ar
  const dir = lang === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = dir
    localStorage.setItem(LANG_KEY, lang)
  }, [lang, dir])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setLegal(null); setMenu(false) } }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const navItems = [
    { href: '#work', label: t.nav.work },
    { href: '#approach', label: t.nav.approach },
    { href: '#process', label: t.nav.process },
    { href: '#studio', label: t.nav.studio },
  ]

  const acceptCookie = () => { localStorage.setItem(COOKIE_KEY, '1'); setCookie(false) }

  return (
    <div className="min-h-screen">
      <a href="#main" className="sr-only focus:not-sr-only">{t.nav.skip}</a>

      <header className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-6 md:px-10">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="text-[15px] font-medium tracking-tight">{t.brand}</span>
            <span className="mono hidden sm:inline">{t.brandSub}</span>
          </a>
          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} className="mono transition-colors hover:text-ink">{n.label}</a>
            ))}
          </nav>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="mono transition-colors hover:text-ink"
              aria-label={t.nav.language}
            >
              {lang === 'en' ? 'العربية' : 'English'}
            </button>
            <span className="hidden sm:block">
              <a href="#contact" className="btn px-4 py-2.5 text-xs">{t.nav.cta}</a>
            </span>
            <button
              onClick={() => setMenu(!menu)}
              className="mono md:hidden"
              aria-expanded={menu}
              aria-label={menu ? t.nav.close : t.nav.menu}
            >
              {menu ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {menu && (
        <div className="fixed inset-x-0 top-16 z-30 border-b border-line bg-paper md:hidden">
          <div className="mx-auto max-w-[1360px] px-6 py-6">
            {navItems.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setMenu(false)} className="block border-b border-line py-4 text-lg">
                {n.label}
              </a>
            ))}
            <a href="#contact" onClick={() => setMenu(false)} className="btn mt-6 w-full justify-center">{t.nav.cta}</a>
          </div>
        </div>
      )}

      <main id="main">
        {/* Hero */}
        <section id="top" className="pt-24 md:pt-28">
          <div className="mx-auto max-w-[1360px] px-6 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-line pb-4">
              <span className="mono">{t.hero.kicker}</span>
              <div className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-4">
                {t.hero.meta.map((m) => (
                  <div key={m.k}>
                    <div className="mono">{m.k}</div>
                    <div className="mt-1 text-sm font-medium">{m.v}</div>
                  </div>
                ))}
              </div>
            </div>

            <Reveal className="pt-10 md:pt-14">
              <h1 className="display">
                <span className="block">{t.hero.title1}</span>
                <span className="block text-graphite">{t.hero.title2}</span>
              </h1>
            </Reveal>

            <div className="mt-10 grid gap-8 pb-12 md:mt-14 md:grid-cols-12">
              <div className="md:col-span-5">
                <span className="mono">Atelier North — 2009 / 2026</span>
              </div>
              <div className="md:col-span-7">
                <p className="lede max-w-[58ch]">{t.hero.lead}</p>
                <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <a href="#work" className="btn">
                    {t.hero.cta}
                    <span aria-hidden="true">{lang === 'ar' ? '↖' : '↗'}</span>
                  </a>
                  <a href="#contact" className="btn-ghost">{t.hero.secondary}</a>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-[1360px] px-6 md:px-10">
            <figure>
              <div className="overflow-hidden bg-shell">
                <img src="/photos/hero.jpg" alt={t.work.items[0].alt} className="photo aspect-[4/3] h-full w-full object-cover md:aspect-[2.35/1]" />
              </div>
              <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                <span className="mono">{t.hero.cap}</span>
                <span className="mono">01 / 05</span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Approach */}
        <section id="approach" className="mt-20 border-t border-line py-16 md:mt-28 md:py-24">
          <div className="mx-auto grid max-w-[1360px] gap-10 px-6 md:grid-cols-12 md:px-10">
            <div className="md:col-span-3">
              <div className="md:sticky md:top-24">
                <p className="mono">{t.approach.label}</p>
              </div>
            </div>
            <div className="md:col-span-9">
              <Reveal>
                <h2 className="h2 max-w-[26ch]">{t.approach.title}</h2>
                <p className="lede mt-6 max-w-[62ch]">{t.approach.intro}</p>
              </Reveal>
              <div className="mt-12 border-t border-line">
                {t.approach.items.map((it) => (
                  <Reveal key={it.n}>
                    <div className="grid gap-3 border-b border-line py-8 md:grid-cols-12 md:gap-6">
                      <div className="num md:col-span-1">{it.n}</div>
                      <h3 className="h3 md:col-span-4">{it.title}</h3>
                      <p className="body md:col-span-7">{it.body}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="border-t border-line bg-shell/50 py-16 md:py-24">
          <div className="mx-auto max-w-[1360px] px-6 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mono">{t.work.label}</p>
                <h2 className="h2 mt-4 max-w-[28ch]">{t.work.title}</h2>
              </div>
              <p className="mono">{t.work.note}</p>
            </div>

            <div className="mt-12 hidden border-b border-line pb-3 md:grid md:grid-cols-12 md:gap-4">
              {t.work.indexHead.map((h, i) => (
                <span key={h} className={`mono ${i === 0 ? 'md:col-span-1' : i === 1 ? 'md:col-span-5' : i === 2 ? 'md:col-span-3' : i === 3 ? 'md:col-span-1' : 'md:col-span-2'}`}>{h}</span>
              ))}
            </div>
            <div className="border-t border-line md:border-t-0">
              {t.work.items.map((p) => (
                <a key={p.n} href="#work" className="sheet-row -mx-3 grid grid-cols-[2.5rem_1fr] items-baseline gap-2 border-b border-line px-3 py-5 md:grid-cols-12 md:gap-4">
                  <span className="num md:col-span-1">{p.n}</span>
                  <span className="md:col-span-5">
                    <span className="block text-base font-medium md:text-lg">{p.title}</span>
                    <span className="mono mt-1 block md:hidden">{p.type} · {p.place} · {p.year}</span>
                  </span>
                  <span className="body hidden md:col-span-3 md:block">{p.type}</span>
                  <span className="mono hidden md:col-span-1 md:block">{p.year}</span>
                  <span className="mono hidden md:col-span-2 md:block">{p.place}</span>
                </a>
              ))}
            </div>

            <div className="mt-16 grid grid-cols-12 gap-5 md:gap-8">
              {t.work.items.map((p, i) => {
                const span =
                  i === 0 ? 'col-span-12 md:col-span-7' :
                  i === 1 ? 'col-span-12 md:col-span-5 md:mt-20' :
                  i === 2 ? 'col-span-12 md:col-span-5' :
                  i === 3 ? 'col-span-12 md:col-span-7 md:mt-20' :
                  'col-span-12'
                const ratio = i === 4 ? '2.6 / 1' : i === 1 ? '4 / 5' : '4 / 3'
                return (
                  <Reveal key={p.n} className={`${span} group`}>
                    <figure>
                      <div className="overflow-hidden bg-paper">
                        <img src={p.img} alt={p.alt} loading="lazy" className="photo h-full w-full object-cover" style={{ aspectRatio: ratio }} />
                      </div>
                      <figcaption className="mt-3 flex items-baseline justify-between gap-4 border-t border-line pt-3">
                        <span className="mono">{p.n} — {p.title}</span>
                        <span className="mono">{p.year}</span>
                      </figcaption>
                      <p className="body mt-3 max-w-[52ch]">{p.blurb}</p>
                    </figure>
                  </Reveal>
                )
              })}
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="border-t border-line py-16 md:py-24">
          <div className="mx-auto max-w-[1360px] px-6 md:px-10">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <p className="mono">{t.process.label}</p>
                <h2 className="h2 mt-4 max-w-[26ch]">{t.process.title}</h2>
              </div>
              <p className="lede max-w-[40ch] text-sm">{t.process.intro}</p>
            </div>
            <div className="mt-14 grid border-t border-line md:grid-cols-4">
              {t.process.steps.map((s, i) => (
                <Reveal key={s.n} delay={i * 70} className={i > 0 ? 'md:border-s md:border-line' : ''}>
                  <div className={`h-full border-b border-line py-7 md:border-b-0 ${i === 0 ? 'md:pe-6' : i === 3 ? 'md:ps-6' : 'md:px-6'}`}>
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="num">{s.n}</span>
                      <span className="mono">{s.dur}</span>
                    </div>
                    <h3 className="h3 mt-6">{s.title}</h3>
                    <p className="body mt-3">{s.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Studio */}
        <section id="studio" className="border-t border-line bg-shell/50 py-16 md:py-24">
          <div className="mx-auto grid max-w-[1360px] items-start gap-10 px-6 md:grid-cols-12 md:gap-14 md:px-10">
            <Reveal className="md:col-span-5">
              <figure>
                <div className="overflow-hidden bg-paper">
                  <img src="/photos/studio.jpg" alt={t.studio.cap} loading="lazy" className="photo h-full w-full object-cover" style={{ aspectRatio: '4 / 5' }} />
                </div>
                <figcaption className="mono mt-3">{t.studio.cap}</figcaption>
              </figure>
            </Reveal>
            <div className="md:col-span-7">
              <p className="mono">{t.studio.label}</p>
              <h2 className="h2 mt-4 max-w-[22ch]">{t.studio.title}</h2>
              <p className="lede mt-6 max-w-[56ch]">{t.studio.body1}</p>
              <p className="body mt-4 max-w-[56ch]">{t.studio.body2}</p>
              <div className="mt-10 grid grid-cols-3 border-t border-line pt-6">
                {t.studio.stats.map((s) => (
                  <div key={s.l}>
                    <div className="text-3xl font-medium tracking-tight md:text-4xl">{s.v}</div>
                    <div className="mono mt-2">{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="border-t border-line py-16 md:py-24">
          <div className="mx-auto max-w-[1360px] px-6 md:px-10">
            <p className="mono">{t.team.label}</p>
            <h2 className="h2 mt-4 max-w-[24ch]">{t.team.title}</h2>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {t.team.people.map((p, i) => (
                <Reveal key={p.name} delay={i * 80} className="group">
                  <figure>
                    <div className="overflow-hidden bg-shell">
                      <img src={p.img} alt={p.name} loading="lazy" className="portrait h-full w-full object-cover" style={{ aspectRatio: '4 / 5' }} />
                    </div>
                    <figcaption className="mt-4 border-t border-line pt-4">
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-base font-medium">{p.name}</span>
                        <span className="mono">{p.role}</span>
                      </div>
                      <p className="body mt-3">{p.bio}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Proof */}
        <section className="border-t border-line py-16 md:py-24">
          <div className="mx-auto max-w-[1360px] px-6 md:px-10">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="mono">{t.proof.label}</p>
              <blockquote className="mt-8">
                <p className="text-[1.35rem] font-light leading-[1.5] tracking-tight md:text-[1.9rem] md:leading-[1.4]">
                  “{t.proof.quote}”
                </p>
              </blockquote>
              <div className="mx-auto mt-8 h-px w-16 bg-brick" />
              <div className="mt-5">
                <div className="text-sm font-medium">{t.proof.name}</div>
                <div className="mono mt-1">{t.proof.role}</div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="bg-ink py-16 text-paper md:py-24">
          <div className="mx-auto grid max-w-[1360px] gap-12 px-6 md:grid-cols-12 md:gap-14 md:px-10">
            <div className="md:col-span-5">
              <p className="mono text-paper/50!">{t.contact.label}</p>
              <h2 className="h2 mt-4 max-w-[18ch] text-paper!">{t.contact.title}</h2>
              <p className="mt-6 max-w-[46ch] text-[0.9375rem] font-light leading-[1.75] text-paper/70">{t.contact.body}</p>
              <dl className="mt-10 space-y-4 border-t border-paper/15 pt-6">
                {t.contact.info.map((r) => (
                  <div key={r.k} className="grid grid-cols-3 gap-4">
                    <dt className="mono text-paper/45!">{r.k}</dt>
                    <dd className="col-span-2 text-sm text-paper/85">
                      {/[+\d]/.test(r.v.slice(0, 2)) ? <span dir="ltr">{r.v}</span> : r.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="md:col-span-7">
              <ContactForm t={t} />
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-paper py-14">
        <div className="mx-auto max-w-[1360px] px-6 md:px-10">
          <div className="grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <div className="flex items-baseline gap-3">
                <span className="text-[15px] font-medium">{t.brand}</span>
                <span className="mono">{t.brandSub}</span>
              </div>
              <p className="body mt-4 max-w-[38ch]">{t.footer.tag}</p>
            </div>
            <div className="md:col-span-3">
              <p className="mono">{t.footer.nav}</p>
              <ul className="mt-4 space-y-2">
                {navItems.map((n) => (
                  <li key={n.href}><a href={n.href} className="text-sm text-graphite transition-colors hover:text-ink">{n.label}</a></li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2">
              <p className="mono">{t.footer.legal}</p>
              <ul className="mt-4 space-y-2">
                <li><button onClick={() => setLegal('privacy')} className="text-sm text-graphite transition-colors hover:text-ink">{t.footer.privacy}</button></li>
                <li><button onClick={() => setLegal('terms')} className="text-sm text-graphite transition-colors hover:text-ink">{t.footer.terms}</button></li>
              </ul>
            </div>
            <div className="md:col-span-2">
              <p className="mono">{t.footer.contact}</p>
              <p className="body mt-4">{t.contact.info[0].v}</p>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-baseline justify-between gap-3 border-t border-line pt-6">
            <p className="mono">{t.footer.rights}</p>
            <p className="mono">{t.footer.note}</p>
          </div>
        </div>
      </footer>

      {cookie && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-paper/15 bg-ink text-paper">
          <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between md:px-10">
            <p className="max-w-[68ch] text-[0.8125rem] font-light leading-relaxed text-paper/70">{t.cookie.text}</p>
            <div className="flex items-center gap-5">
              <button onClick={() => setLegal('privacy')} className="mono text-paper/50! hover:text-paper!">{t.cookie.more}</button>
              <button onClick={acceptCookie} className="bg-paper px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:bg-brick hover:text-paper">
                {t.cookie.accept}
              </button>
            </div>
          </div>
        </div>
      )}

      {legal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4 backdrop-blur-sm" onClick={() => setLegal(null)}>
          <div
            role="dialog"
            aria-modal="true"
            className="max-h-[82vh] w-full max-w-2xl overflow-y-auto bg-paper p-7 md:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6">
              <h2 className="h2 text-[1.5rem]!">{legal === 'privacy' ? t.legal.privacy.title : t.legal.terms.title}</h2>
              <button onClick={() => setLegal(null)} className="mono hover:text-ink" aria-label={t.legal.close}>✕</button>
            </div>
            <div className="mt-6 space-y-4">
              {(legal === 'privacy' ? t.legal.privacy.body : t.legal.terms.body).map((p) => (
                <p key={p.slice(0, 24)} className="body">{p}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ContactForm({ t }: { t: typeof en }) {
  const [form, setForm] = useState({ name: '', email: '', type: t.contact.types[0], message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [k]: e.target.value })
    setErrors({ ...errors, [k]: '' })
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!form.name.trim()) next.name = '·'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) next.email = '·'
    if (form.message.trim().length < 10) next.message = '·'
    setErrors(next)
    if (Object.keys(next).length === 0) setSent(true)
  }

  if (sent) {
    return (
      <div className="border border-paper/15 p-8 md:p-10">
        <div className="mono text-paper/50!">—</div>
        <h3 className="h3 mt-4 text-paper!">{t.contact.successTitle}</h3>
        <p className="mt-3 text-sm font-light text-paper/70">{t.contact.successBody}</p>
        <button onClick={() => { setSent(false); setForm({ name: '', email: '', type: t.contact.types[0], message: '' }) }} className="mono mt-8 text-paper/60! hover:text-paper!">
          {t.contact.again}
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="space-y-7" noValidate>
      <div className="grid gap-7 sm:grid-cols-2">
        <label className="block">
          <span className="mono text-paper/50!">{t.contact.name}</span>
          <input className={`field mt-2 ${errors.name ? 'field-error' : ''}`} value={form.name} onChange={set('name')} autoComplete="name" />
        </label>
        <label className="block">
          <span className="mono text-paper/50!">{t.contact.email}</span>
          <input className={`field mt-2 ${errors.email ? 'field-error' : ''}`} value={form.email} onChange={set('email')} autoComplete="email" inputMode="email" dir="ltr" />
        </label>
      </div>
      <label className="block">
        <span className="mono text-paper/50!">{t.contact.type}</span>
        <select className="field mt-2" value={form.type} onChange={set('type')}>
          {t.contact.types.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </label>
      <label className="block">
        <span className="mono text-paper/50!">{t.contact.message}</span>
        <textarea
          rows={4}
          className={`field mt-2 ${errors.message ? 'field-error' : ''}`}
          value={form.message}
          onChange={set('message')}
          placeholder={t.contact.messagePlaceholder}
        />
      </label>
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button type="submit" className="bg-paper px-6 py-3 text-sm font-medium text-ink transition-colors hover:bg-brick hover:text-paper">
          {t.contact.submit}
        </button>
        <p className="mono text-paper/40!">{t.contact.note}</p>
      </div>
    </form>
  )
}
