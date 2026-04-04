import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiArrowUp } from 'react-icons/fi'

const navLinks = ['Inicio', 'Sobre Mí', 'Experiencia', 'Habilidades', 'Proyectos', 'Contacto']
const hrefs    = ['inicio', 'sobre-mi', 'experiencia', 'habilidades', 'proyectos', 'contacto']

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer className="bg-bg-primary border-t border-[rgba(124,58,237,0.1)] relative">
      <div className="container-custom py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-10">
          {/* Logo */}
          <div className="font-mono text-2xl font-bold">
            <span className="text-[#7c3aed]">&lt;</span>
            <span className="gradient-text">CR</span>
            <span className="text-[#06b6d4]">/&gt;</span>
          </div>

          {/* Nav */}
          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((label, i) => (
              <button
                key={label}
                onClick={() => document.getElementById(hrefs[i])?.scrollIntoView({ behavior: 'smooth' })}
                className="text-sm text-[#8892b0] hover:text-white transition-colors"
              >
                {label}
              </button>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              { icon: FiGithub, href: 'https://github.com/chrisis17' },
              { icon: FiLinkedin, href: 'https://www.linkedin.com/in/christian-rojas-rojas/' },
            ].map(({ icon: Icon, href }) => (
              <a
                key={href}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 flex items-center justify-center rounded-lg glass-card text-[#8892b0] hover:text-white hover:border-[rgba(124,58,237,0.4)] transition-all"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(124,58,237,0.3)] to-transparent mb-8" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8892b0] text-sm text-center">
            © 2025 <span className="text-white">Christian Rojas</span>. Todos los derechos reservados.
          </p>
          <p className="text-[#8892b0] text-xs font-mono">
            Diseñado y desarrollado con{' '}
            <span className="text-[#7c3aed]">React</span> +{' '}
            <span className="text-[#06b6d4]">Tailwind</span>
          </p>
        </div>
      </div>

      {/* Back to top */}
      <motion.button
        onClick={scrollTop}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.95 }}
        className="absolute bottom-8 right-6 w-10 h-10 flex items-center justify-center rounded-xl gradient-bg text-white shadow-lg shadow-[rgba(124,58,237,0.4)] hover:opacity-90 transition-all"
        aria-label="Volver arriba"
      >
        <FiArrowUp size={18} />
      </motion.button>
    </footer>
  )
}
