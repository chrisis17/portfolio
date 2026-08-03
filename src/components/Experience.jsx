import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const experiences = [
  {
    role: 'Desarrollador Freelance',
    company: 'Independiente',
    period: '6 meses',
    type: 'Freelance',
    description:
      'Realicé diversos proyectos para clientes, desarrollando soluciones web completas con enfoque en la calidad, el rendimiento y las necesidades del cliente. Gestión integral del ciclo de vida de los proyectos.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Python', 'SQLite'],
    color: '#7c3aed',
  },
  {
    role: 'Backend Developer',
    company: 'TxDxSecure',
    period: '6 meses',
    type: 'Empresa',
    description:
      'Empresa de seguridad informática donde desarrollé un backend robusto y escalable con django y postresql. Trabajé con arquitecturas orientadas a la protección de datos, implementando autenticación avanzada y control de accesos.',
    tags: ['Django', 'Python', 'PostgreSQL', 'REST API', 'Seguridad'],
    color: '#0891b2',
  },
  {
    role: 'Analista de Inteligencia Artificial',
    company: 'Nettalco',
    period: 'Mar 2025 – Feb 2026',
    type: 'Empresa',
    description:
      'Desarrollé proyectos fullstack enfocados en automatizar procesos de matización integrando modelos de IA. En el proyecto más importante logre reducir el tiempo de un proceso que tardaba 5 minutos a 10 segundos, esto redujo enormemente el trabajo de los matizadores y aumento su productividad',
    tags: ['React', 'Next.js', 'Python', 'MariaDB', 'Oracle', 'IA'],
    color: '#06b6d4',
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="experiencia" className="section-padding bg-bg-primary relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#06b6d4] rounded-full opacity-[0.04] blur-3xl pointer-events-none" />

      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="font-mono text-[#06b6d4] text-sm tracking-widest">// experiencia</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
            Mi <span className="gradient-text">Trayectoria</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-[#7c3aed] via-[#06b6d4] to-transparent md:-translate-x-1/2" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.company}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.2 + 0.2 }}
                className={`relative flex flex-col md:flex-row ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } items-start md:items-center gap-8`}
              >
                {/* Content card */}
                <div className={`flex-1 ml-12 md:ml-0 ${i % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <motion.div
                    whileHover={{ scale: 1.01, y: -2 }}
                    className={`glass-card rounded-2xl p-6 relative overflow-hidden transition-all duration-300 ${
                      exp.current ? 'border-[rgba(6,182,212,0.3)]' : ''
                    }`}
                    style={{ borderColor: exp.current ? 'rgba(6,182,212,0.25)' : undefined }}
                  >
                    {/* Gradient accent top */}
                    <div
                      className="absolute top-0 left-0 right-0 h-0.5"
                      style={{ background: `linear-gradient(to right, ${exp.color}, transparent)` }}
                    />

                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                        <p className="text-sm font-semibold" style={{ color: exp.color }}>
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <span className="text-xs font-mono text-[#8892b0] glass px-3 py-1 rounded-full border-0">
                          {exp.period}
                        </span>
                        {exp.current && (
                          <span className="text-xs text-[#06b6d4] flex items-center gap-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#06b6d4] animate-pulse" />
                            Actual
                          </span>
                        )}
                      </div>
                    </div>

                    <p className="text-[#8892b0] text-sm leading-relaxed mb-5">{exp.description}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map(tag => (
                        <span
                          key={tag}
                          className="tag"
                          style={{ color: exp.color === '#06b6d4' ? '#67e8f9' : undefined }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-6 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: i * 0.2 + 0.4, type: 'spring' }}
                    className="w-8 h-8 rounded-full flex items-center justify-center"
                    style={{ background: `radial-gradient(circle, ${exp.color}33 0%, transparent 70%)` }}
                  >
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ background: exp.color, boxShadow: `0 0 10px ${exp.color}80` }}
                    />
                  </motion.div>
                </div>

                {/* Date (desktop, opposite side) */}
                <div className={`hidden md:block flex-1 ${i % 2 === 0 ? 'md:pl-12' : 'md:pr-12 text-right'}`}>
                  <span className="font-mono text-[#8892b0] text-sm">{exp.type}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
