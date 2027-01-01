import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { skills } from '../data/skills'
import SectionHeading from './ui/SectionHeading'
import Reveal from './ui/Reveal'
import TechIcon from './ui/TechIcon'
import { useLang } from '../context/LanguageContext'

const REACH = 170 // px around the pointer in which logos grow

/* A bare logo with its name. It swells as the pointer gets near, like icons in a dock. */
function Skill({ skill, pointerX }) {
  const ref = useRef(null)
  const target = useTransform(pointerX, (x) => {
    if (x === null || !ref.current) return 1
    const box = ref.current.getBoundingClientRect()
    const near = Math.max(0, 1 - Math.abs(x - (box.left + box.width / 2)) / REACH)
    return 1 + 0.5 * near * near
  })
  const scale = useSpring(target, { stiffness: 320, damping: 26, mass: 0.4 })

  return (
    <li ref={ref} className="flex flex-col items-center gap-3">
      <motion.span style={{ scale }} className="block origin-bottom">
        <TechIcon icon={skill.icon} className="h-10 w-10 lg:h-12 lg:w-12" />
      </motion.span>
      <span dir="ltr" className="whitespace-nowrap text-xs font-semibold text-muted sm:text-sm">
        {skill.name}
      </span>
    </li>
  )
}

export default function Skills() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const pointerX = useMotionValue(null)

  return (
    <section id="skills" className="relative py-14 sm:py-16">
      <div className="mx-auto max-w-[84rem] px-6 lg:px-10">
        <SectionHeading index="// 02" kicker={t('skills.kicker')} title={t('skills.title')} accent={t('skills.accent')} />

        <Reveal className="mt-12">
          <ul
            onPointerMove={(e) => {
              // only the single desktop row behaves as a dock
              if (!reduce && e.pointerType === 'mouse' && window.innerWidth >= 1024) pointerX.set(e.clientX)
            }}
            onPointerLeave={() => pointerX.set(null)}
            className="grid grid-cols-4 gap-y-9 sm:grid-cols-6 lg:grid-cols-12"
          >
            {skills.map((s) => (
              <Skill key={s.name} skill={s} pointerX={pointerX} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
