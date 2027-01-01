import { ofType } from '../data/projects'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { OutLink, Picture } from './ui/WorkItem'
import { useLang } from '../context/LanguageContext'

const demo = (p) => (p.offline ? null : p.live)
// Sites with a working demo come first
const websites = [...ofType('website')].sort((a, b) => Boolean(demo(b)) - Boolean(demo(a)))

/* Every website at a small size: picture, name, what it is, demo */
export default function Projects() {
  const { t, pick } = useLang()
  return (
    <section id="websites" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-[84rem] px-6 lg:px-10">
        <SectionHeading index="// 03" kicker={t('work.kicker')} title={t('work.title')} accent={t('work.accent')} />

        <Reveal className="mt-10">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 lg:grid-cols-5">
            {websites.map((p) => (
              <li key={p.id} className="flex flex-col">
                <Picture src={`/projects/cards/${p.id}.webp`} />
                <h3 className="mt-3 font-extrabold leading-snug text-ink">{pick(p, 'title')}</h3>
                <p className="mb-2 mt-0.5 text-sm leading-snug text-muted">{pick(p, 'category')}</p>
                {demo(p) ? (
                  <OutLink href={demo(p)} about={pick(p, 'title')} className="mt-auto self-start text-sm">
                    {t('work.demo')}
                  </OutLink>
                ) : (
                  <span className="mt-auto text-sm text-faint">{t(p.live ? 'work.offline' : 'work.internal')}</span>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
