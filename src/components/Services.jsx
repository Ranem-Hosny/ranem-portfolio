import services from '../data/services'
import { stats } from '../data/profile'
import { FOCUS_RING } from './ui/WorkItem'
import { smoothScrollTo } from '../utils/scroll'
import { useLang } from '../context/LanguageContext'

/* What she does, how much of it, and her background: one panel. Each service opens its section. */
export default function Services() {
  const { t, pick } = useLang()

  return (
    <div className="glass overflow-hidden rounded-3xl border-line-strong shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      {/* 1px gaps over the line colour draw the dividers at every column count */}
      <ul className="grid grid-cols-2 gap-px bg-[color:var(--border)] sm:grid-cols-3 lg:grid-cols-6" aria-label={t('services.label')}>
        {services.map(({ id, to, count, more }) => (
          <li key={id} className="bg-[color:var(--surface-solid)]">
            <a
              href={`#${to}`}
              onClick={(e) => {
                e.preventDefault()
                smoothScrollTo(to, 30)
              }}
              className={`group flex h-full flex-col justify-center gap-1.5 px-3 py-7 text-center transition-colors duration-300 hover:bg-[color:var(--accent)] sm:py-8 ${FOCUS_RING} focus-visible:!-outline-offset-4`}
            >
              <span className="text-xl font-extrabold leading-tight tracking-tight text-ink transition-colors group-hover:text-bg lg:text-[1.35rem]">
                {t(`services.names.${id}`)}
              </span>
              <span className="font-bold text-accent transition-colors group-hover:text-bg">
                {count ? t('services.count')(count, more) : t('services.none')}
              </span>
            </a>
          </li>
        ))}
      </ul>

      <ul className="flex flex-wrap justify-center gap-x-10 gap-y-2 border-t border-line bg-[color:var(--surface-solid)] px-4 py-4 sm:gap-x-16">
        {stats.map((s) => (
          <li key={s.label} className="text-sm text-muted sm:text-base">
            <span className="me-1.5 font-extrabold text-ink">{s.value}</span>
            {pick(s, 'label')}
          </li>
        ))}
      </ul>
    </div>
  )
}
