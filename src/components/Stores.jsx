import { ofType } from '../data/projects'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { OutLink, Picture } from './ui/WorkItem'
import { useLang } from '../context/LanguageContext'

const PLATFORMS = ['salla', 'wordpress']

/* Sites built on a ready-made platform: Salla and WordPress */
export default function Stores() {
  const { t, pick } = useLang()
  return (
    <section id="stores" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-[84rem] px-6 lg:px-10">
        <SectionHeading index="// 05" kicker={t('stores.kicker')} title={t('stores.title')} accent={t('stores.accent')} />

        <Reveal className="mt-10">
          <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {PLATFORMS.flatMap((platform) =>
              ofType(platform).map((p) => (
                <li key={p.id}>
                  <Picture src={`/projects/cards/${p.id}.webp`} />
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-2xl font-extrabold tracking-tight text-ink">{pick(p, 'title')}</h3>
                    <span className="rounded-md bg-line px-2 py-0.5 text-sm font-bold text-ink">{t(`stores.${platform}`)}</span>
                  </div>
                  <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{pick(p, 'description')}</p>
                  <OutLink href={p.live} about={pick(p, 'title')} className="mt-4">
                    {t('work.demo')}
                  </OutLink>
                </li>
              ))
            )}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
