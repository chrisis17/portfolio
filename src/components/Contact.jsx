import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMail, FiLinkedin, FiGithub, FiSend, FiCheck, FiPhone } from 'react-icons/fi'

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
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Integra con Formspree: cambia la action del form por tu endpoint
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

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

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            onSubmit={handleSubmit}
            className="glass-card rounded-2xl p-6 flex flex-col gap-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs text-[#8892b0] mb-1.5 font-medium">Nombre</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Tu nombre"
                  className="w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(124,58,237,0.15)] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#8892b0] outline-none focus:border-[rgba(124,58,237,0.5)] focus:ring-1 focus:ring-[rgba(124,58,237,0.2)] transition-all"
                />
              </div>
              <div className="col-span-2 sm:col-span-1">
                <label className="block text-xs text-[#8892b0] mb-1.5 font-medium">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  className="w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(124,58,237,0.15)] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#8892b0] outline-none focus:border-[rgba(124,58,237,0.5)] focus:ring-1 focus:ring-[rgba(124,58,237,0.2)] transition-all"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs text-[#8892b0] mb-1.5 font-medium">Asunto</label>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="¿En qué puedo ayudarte?"
                className="w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(124,58,237,0.15)] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#8892b0] outline-none focus:border-[rgba(124,58,237,0.5)] focus:ring-1 focus:ring-[rgba(124,58,237,0.2)] transition-all"
              />
            </div>
            <div>
              <label className="block text-xs text-[#8892b0] mb-1.5 font-medium">Mensaje</label>
              <textarea
                name="message"
                required
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Cuéntame sobre tu proyecto..."
                className="w-full bg-[rgba(255,255,255,0.04)] border border-[rgba(124,58,237,0.15)] rounded-lg px-4 py-2.5 text-sm text-white placeholder-[#8892b0] outline-none focus:border-[rgba(124,58,237,0.5)] focus:ring-1 focus:ring-[rgba(124,58,237,0.2)] transition-all resize-none"
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-300 ${
                sent
                  ? 'bg-green-500 text-white'
                  : 'gradient-bg text-white hover:opacity-90 glow-violet'
              }`}
            >
              {sent ? (
                <>
                  <FiCheck size={16} />
                  ¡Mensaje enviado!
                </>
              ) : (
                <>
                  <FiSend size={16} />
                  Enviar Mensaje
                </>
              )}
            </motion.button>

            <p className="text-[#8892b0] text-xs text-center">
              También puedes escribirme directamente a{' '}
              <a href="mailto:chriskevrojas2@gmail.com" className="text-[#a78bfa] hover:text-[#7c3aed]">
                chriskevrojas2@gmail.com
              </a>
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
