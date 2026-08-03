import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMail, FiLinkedin, FiGithub, FiPhone } from 'react-icons/fi'
import { FaWhatsapp } from 'react-icons/fa'

const contactLinks = [
  {
    icon: FiMail,
    label: 'Email',
    value: 'chriskevrojas2@gmail.com',
    href: 'mailto:chriskevrojas2@gmail.com',
    color: '#7c3aed',
  },
  {
    icon: FiPhone,
    label: 'WhatsApp (solo mensajes)',
    value: '+51 929 848 297',
    href: 'https://wa.me/51929848297',
    color: '#25d366',
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'christian-rojas-rojas',
    href: 'https://www.linkedin.com/in/christian-rojas-rojas/',
    color: '#0891b2',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: '@chrisis17',
    href: 'https://github.com/chrisis17',
    color: '#a78bfa',
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="contacto" className="section-padding bg-bg-secondary relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-[#7c3aed] rounded-full opacity-[0.05] blur-3xl pointer-events-none" />
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#06b6d4] rounded-full opacity-[0.04] blur-3xl pointer-events-none" />

      <div className="container-custom" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <span className="font-mono text-[#06b6d4] text-sm tracking-widest">// contacto</span>
          <h2 className="text-4xl md:text-5xl font-extrabold mt-2">
            ¿<span className="gradient-text">Trabajamos</span> Juntos?
          </h2>
          <p className="text-[#8892b0] mt-4 max-w-xl mx-auto">
            Estoy disponible para proyectos freelance, oportunidades laborales y colaboraciones.
            ¡No dudes en contactarme!
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-2">Hablemos</h3>
            <p className="text-[#8892b0] text-sm mb-8 leading-relaxed">
              Cuéntame sobre tu proyecto o idea. Tengo disponibilidad inmediata
              y respondo en menos de 24 horas.
            </p>

            <div className="flex flex-col gap-4">
              {contactLinks.map(({ icon: Icon, label, value, href, color }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ x: 4 }}
                  className="flex items-center gap-4 p-4 glass-card rounded-xl hover:border-[rgba(124,58,237,0.3)] transition-all duration-200 group"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex-shrink-0 flex items-center justify-center"
                    style={{ background: `${color}18` }}
                  >
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div>
                    <p className="text-[#8892b0] text-xs">{label}</p>
                    <p className="text-white text-sm font-medium group-hover:text-[#a78bfa] transition-colors">
                      {value}
                    </p>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="mt-8 flex items-center gap-3 p-4 glass-card rounded-xl"
            >
              <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
              <div>
                <p className="text-white text-sm font-semibold">Disponible para proyectos</p>
                <p className="text-[#8892b0] text-xs">Tiempo de respuesta: &lt; 24h</p>
              </div>
            </motion.div>
          </motion.div>

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col justify-center"
          >
            <div className="glass-card rounded-2xl p-8 text-center">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: '#25d36618' }}
              >
                <FaWhatsapp size={44} style={{ color: '#25d366' }} />
              </div>
              <h3 className="text-xl font-bold mb-3">Escríbeme por WhatsApp</h3>
              <p className="text-[#8892b0] text-sm mb-8 leading-relaxed">
                Respondo rápido y sin rodeos. Cuéntame tu idea, proyecto o propuesta
                laboral y te responderé en menos de 24 horas.
              </p>
              <motion.a
                href="https://wa.me/51929848297"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-white text-base glow-violet transition-all duration-300"
                style={{ background: '#25d366' }}
              >
                <FaWhatsapp size={22} />
                Enviar WhatsApp
              </motion.a>
              <p className="text-[#8892b0] text-xs mt-6">
                O si prefieres, escríbeme a{' '}
                <a href="mailto:chriskevrojas2@gmail.com" className="text-[#a78bfa] hover:text-[#7c3aed]">
                  chriskevrojas2@gmail.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
