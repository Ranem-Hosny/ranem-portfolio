import { designs } from '../data/designs'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import { OutLink, Picture } from './ui/WorkItem'
import { useLang } from '../context/LanguageContext'

export default function UiDesign() {
  const { t, pick } = useLang()
  return (
    <section id="ui" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-[84rem] px-6 lg:px-10">
        <SectionHeading index="// 04" kicker={t('ui.kicker')} title={t('ui.title')} accent={t('ui.accent')} />

        <Reveal className="mt-10">
          <ul className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {designs.map((d) => (
              <li key={d.id}>
                <Picture src={d.image} ratio="aspect-[730/476]">
                  {d.phones && (
                    <div dir="ltr" style={{ background: d.tint }} className="flex h-full items-start justify-center gap-[4%] px-[6%] pt-[6%]">
                      {d.phones.map((src, i) => (
                        <img key={src} src={src} alt="" loading="lazy" className={`w-[27%] rounded-[8%/4%] shadow-[0_14px_28px_-12px_rgba(15,60,100,0.5)] ${i === 1 ? '' : 'mt-[6%]'}`} />
                      ))}
                    </div>
                  )}
                </Picture>
                <h3 className="mt-5 text-2xl font-extrabold tracking-tight text-ink">{pick(d, 'title')}</h3>
                <p className="mt-2 max-w-[60ch] leading-relaxed text-muted">{pick(d, 'description')}</p>
                <OutLink href={d.figma} about={d.title} className="mt-4">
                  {t('work.figma')}
                </OutLink>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
