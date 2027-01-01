import { apps } from '../data/apps'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { OutLink, Picture } from './ui/WorkItem'
import { useLang } from '../context/LanguageContext'

export default function Apps() {
  const { t, pick } = useLang()
  return (
    <section id="apps" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-[84rem] px-6 lg:px-10">
        <SectionHeading index="// 06" kicker={t('apps.kicker')} title={t('apps.title')} accent={t('apps.accent')} />

        <Reveal className="mt-10">
          <ul className="grid gap-x-6 gap-y-12 lg:grid-cols-3">
            {apps.map((app) => (
              <li key={app.id}>
                <Picture ratio="aspect-video">
                  {/* scaled a touch so the rounded corners drawn into a poster stay out of view */}
                  <img src={`/posters/${app.id}.webp`} alt="" loading="lazy" className="h-full w-full scale-[1.03] object-cover" />
                </Picture>
                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">{pick(app, 'title')}</h3>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{pick(app, 'description')}</p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {app.figma && (
                    <OutLink href={app.figma} about={pick(app, 'title')}>
                      {t('work.figma')}
                    </OutLink>
                  )}
                  {app.store ? (
                    <OutLink href={app.store} about={pick(app, 'title')}>
                      {t('apps.download')}
                    </OutLink>
                  ) : (
                    <span className="rounded-md bg-line px-2 py-0.5 text-sm font-bold text-ink">{t('apps.soon')}</span>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
