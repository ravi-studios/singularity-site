import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { AnimatedWave } from './AnimatedWave'

const footerLinks = {
  Produto: [
    { name: 'Recursos', href: '#recursos' },
    { name: 'Como funciona', href: '#como-funciona' },
    { name: 'Planos', href: '#planos' },
    { name: 'Ecossistema', href: '#integracoes' },
  ],
  Operação: [
    { name: 'Automação & Spintax', href: '#automacao' },
    { name: 'CRM em Equipe', href: '#recursos' },
    { name: 'Segurança', href: '#seguranca' },
    { name: 'Instalar extensão', href: '#instalar', badge: 'v1.0' },
  ],
  Suporte: [
    { name: 'Central de Suporte', route: '/suporte' },
    { name: 'Dúvidas Frequentes', route: '/suporte', hash: '#faq' },
    { name: 'Reportar um Problema', route: '/suporte', hash: '#contato' },
    { name: 'suporte@singularity.app', external: 'mailto:suporte@singularity.app' },
  ],
  Legal: [
    { name: 'Política de Privacidade', route: '/privacidade' },
    { name: 'Segurança & Dados', href: '#seguranca' },
  ],
}

export function FooterSection({ onNavigate, currentPage }) {
  const handleLink = (e, link) => {
    if (link.external) return
    if (link.route) {
      e.preventDefault()
      onNavigate(link.route, link.hash || '')
      return
    }
    if (link.href && currentPage !== '/') {
      e.preventDefault()
      onNavigate('/', link.href)
    }
  }

  return (
    <footer className="relative border-t border-foreground/10">
      <div className="absolute inset-0 h-64 opacity-25 pointer-events-none overflow-hidden">
        <AnimatedWave />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="col-span-2">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="inline-flex items-center gap-2.5 mb-6 cursor-pointer"
              >
                <img
                  src="/logo.png"
                  alt="Singularity"
                  className="w-8 h-8 rounded-full border border-accent/30"
                />
                <span className="text-2xl font-display">Singularity</span>
                <span className="text-xs text-accent font-mono">v1.0</span>
              </button>

              <p className="text-muted-foreground leading-relaxed mb-8 max-w-xs text-sm">
                Extensão Chrome de produtividade, respostas rápidas, áudios PTT,
                automação e CRM colaborativo para WhatsApp Web.
              </p>

              <div className="flex gap-6">
                <a
                  href="mailto:contato@singularity.app"
                  className="text-sm text-muted-foreground hover:text-accent transition-colors inline-flex items-center gap-1 group"
                >
                  Contato
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('/privacidade')}
                  className="text-sm text-muted-foreground hover:text-accent transition-colors inline-flex items-center gap-1 group cursor-pointer"
                >
                  Privacidade
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>

            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h3 className="text-sm font-medium text-foreground mb-6">{title}</h3>
                <ul className="space-y-4">
                  {links.map((link) => (
                    <li key={link.name}>
                      <a
                        href={link.external || link.href || `${link.route || ''}${link.hash || ''}` || '#'}
                        onClick={(e) => handleLink(e, link)}
                        className="text-sm text-muted-foreground hover:text-accent transition-colors inline-flex items-center gap-2"
                      >
                        {link.name}
                        {link.badge && (
                          <span className="text-[11px] font-mono px-2 py-0.5 bg-accent/15 text-accent border border-accent/30 rounded-full">
                            {link.badge}
                          </span>
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="py-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Singularity Integration. Ferramenta independente,
            sem afiliação com WhatsApp LLC ou Meta Platforms, Inc.
          </p>

          <div className="flex items-center gap-2 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            Todos os serviços operacionais
          </div>
        </div>
      </div>
    </footer>
  )
}
