import { projects } from '../data/projects'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { OutLink, Picture } from './ui/WorkItem'
import { useLang } from '../context/LanguageContext'

/**
 * SEO work. `results` are measured values, [before, after]; labels live in the strings file under seo.results.
 * Both come from the SEO report of each site. A null "before" means the report has no starting value.
 */
const SITES = [
  {
    id: 'riyadh-foundry',
    results: {
      performance: ['96', '98'],
      cls: ['0.25', '0.002'],
      images: ['17 MB', '5.1 MB'],
      urls: ['31,408', '7,839'],
      seo: [null, '100'],
    },
  },
  {
    id: 'lavande',
    results: {
      products: ['0', '516 / 519'],
      brands: ['0', '90'],
      linked: ['0', '514 / 524'],
      sitemaps: ['2', '3'],
      categories: [null, '48 / 51'],
    },
  },
]

export default function Seo() {
  const { t, pick } = useLang()
  return (
    <section id="seo" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-[84rem] px-6 lg:px-10">
        <SectionHeading index="// 07" kicker={t('seo.kicker')} title={t('seo.title')} accent={t('seo.accent')} />

        <Reveal className="mt-10">
          <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {SITES.map(({ id, results }) => {
              const site = projects.find((p) => p.id === id)
              return (
                <li key={id}>
                  <Picture src={`/projects/cards/${id}.webp`} />
                  <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">{pick(site, 'title')}</h3>
                  <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{t(`seo.sites.${id}`)}</p>
                  <OutLink href={site.live} about={pick(site, 'title')} className="mt-4">
                    {t('work.demo')}
                  </OutLink>
                  {results && (
                    <table className="mt-5 w-full text-start">
                      <thead className="text-sm text-faint">
                        <tr className="border-b border-line-strong">
                          <th scope="col" className="py-2 text-start font-semibold">{t('seo.result')}</th>
                          <th scope="col" className="px-3 py-2 text-start font-semibold">{t('seo.before')}</th>
                          <th scope="col" className="py-2 text-start font-semibold">{t('seo.after')}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {Object.entries(results).map(([key, [before, after]]) => (
                          <tr key={key} className="border-b border-line-strong">
                            <th scope="row" className="py-2.5 text-start font-normal text-muted">{t(`seo.results.${key}`)}</th>
                            <td className="whitespace-nowrap px-3 py-2.5 tabular-nums text-muted"><bdi dir="ltr">{before}</bdi></td>
                            <td className="whitespace-nowrap py-2.5 text-lg font-extrabold tabular-nums text-accent"><bdi dir="ltr">{after}</bdi></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
