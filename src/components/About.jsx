import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FiCode, FiMapPin, FiBriefcase, FiBook, FiDownload, FiUser
} from 'react-icons/fi'

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const infoItems = [
  { icon: FiBook, label: 'Ciencias de la Computación' },
  { icon: FiMapPin, label: 'Perú' },
  { icon: FiBriefcase, label: 'Disponible para proyectos' },
  { icon: FiCode, label: 'Python · React · Django · Next.js' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="sobre-mi" className="section-padding bg-bg-secondary relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#7c3aed] rounded-full opacity-[0.04] blur-3xl pointer-events-none" />

      <div className="container-custom" ref={ref}>
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-16"
        >
          <span className="font-mono text-[#06b6d4] text-sm tracking-widest">// sobre mí</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
            ¿Quién <span className="gradient-text">Soy?</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14 items-center">
          {/* Avatar column */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: 0.15 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Avatar placeholder */}
              <div className="w-64 h-64 md:w-72 md:h-72 rounded-2xl glass-card flex items-center justify-center relative overflow-hidden glow-violet">
                <div className="absolute inset-0 gradient-bg opacity-10" />
                <FiUser size={100} className="text-[#7c3aed] opacity-60" />
              </div>

              {/* Floating badge 1 */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-6 glass-card rounded-xl px-4 py-3 flex items-center gap-2 text-sm font-semibold"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                Disponible
              </motion.div>

              {/* Floating badge 2 */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -top-4 -left-6 glass-card rounded-xl px-4 py-3 text-sm font-mono gradient-text font-semibold"
              >
                &lt;FullStack /&gt;
              </motion.div>
            </div>
          </motion.div>

          {/* Content column */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-2xl font-bold mb-1">Christian Rojas</h3>
            <p className="gradient-text font-mono text-sm mb-5 font-medium">
              Computer Science Professional
            </p>

            <p className="text-[#8892b0] leading-relaxed mb-4">
              Soy un desarrollador apasionado por la tecnología, especializado en{' '}
              <span className="text-white">Inteligencia Artificial</span>,{' '}
              <span className="text-white">Automatización</span> y el desarrollo de
              aplicaciones Fullstack robustas y escalables. Mi objetivo es crear
              soluciones que generen impacto real en los negocios.
            </p>

            <p className="text-[#8892b0] leading-relaxed mb-8">
              Con experiencia en entornos freelance y corporativos, he trabajado en
              proyectos de seguridad informática y análisis de IA, desarrollando una
              visión integral del ciclo de vida del software.
            </p>

            {/* Info grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {infoItems.map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 text-sm text-[#8892b0]"
                >
                  <span className="w-8 h-8 flex-shrink-0 flex items-center justify-center rounded-lg bg-[rgba(124,58,237,0.12)] text-[#7c3aed]">
                    <Icon size={15} />
                  </span>
                  {label}
                </div>
              ))}
            </div>

            <a
              href="/cv-christian-rojas.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-bg text-white text-sm font-semibold hover:opacity-90 hover:scale-105 transition-all duration-200"
            >
              <FiDownload size={16} />
              Descargar CV
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
