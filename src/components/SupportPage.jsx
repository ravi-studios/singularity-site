import React, { useState } from 'react'
import { ArrowLeft, LifeBuoy, Mail, Clock, MessageSquare, Check, Copy, ChevronDown } from 'lucide-react'

const SUPPORT_EMAIL = 'suporte@singularity.app'

const FAQS = [
  {
    q: 'A extensão não apareceu no WhatsApp Web após instalar. O que faço?',
    a: 'Recarregue a aba do WhatsApp Web (F5 ou Ctrl+R) após instalar ou atualizar a extensão. Se ainda não aparecer, verifique em chrome://extensions se o Singularity Integration está ativado.',
  },
  {
    q: 'Como compartilhar o CRM com minha equipe?',
    a: 'Abra o Painel do Singularity → Configurações → Conta Singularity, faça login e clique em "Criar Equipe". Compartilhe o código de convite gerado com os demais atendentes para que todos trabalhem no mesmo pipeline.',
  },
  {
    q: 'Como transferir minhas mensagens, áudios e funis para outro computador?',
    a: 'No Painel do Singularity, acesse Configurações (ou a aba Backup) e clique em Exportar Backup. No novo computador, basta importar esse arquivo para restaurar toda a sua biblioteca.',
  },
  {
    q: 'Os áudios enviados chegam como gravados na hora?',
    a: 'Sim. Tanto áudios gravados direto pelo microfone (com supressão de ruído) quanto arquivos .mp3/.ogg importados são enviados como nota de voz (PTT) no WhatsApp Web.',
  },
]

export function SupportPage({ onBack }) {
  const [openFaq, setOpenFaq] = useState(0)
  const [copied, setCopied] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', subject: 'Dúvida geral', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(SUPPORT_EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`[Singularity Suporte] ${form.subject} — ${form.name || 'Usuário'}`)
    const body = encodeURIComponent(
      `Nome: ${form.name}\nE-mail: ${form.email}\nAssunto: ${form.subject}\n\nMensagem:\n${form.message}`,
    )
    window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`
    setSubmitted(true)
  }

  return (
    <main className="mx-auto max-w-4xl px-6 pt-32 pb-24">
      <button
        type="button"
        onClick={onBack}
        className="mb-8 inline-flex items-center gap-2 text-sm font-mono text-muted-foreground transition hover:text-accent cursor-pointer"
      >
        <ArrowLeft className="h-4 w-4" />
        Voltar para o início
      </button>

      {/* Header */}
      <div className="mb-12">
        <div className="mb-5 inline-flex items-center gap-2 border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
          <LifeBuoy className="h-3.5 w-3.5" />
          CENTRAL DE SUPORTE
        </div>
        <h1 className="font-display text-4xl sm:text-6xl tracking-tight text-foreground">
          Como podemos ajudar?
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          Tire dúvidas sobre instalação, recursos, CRM em equipe ou reporte qualquer
          comportamento inesperado na extensão Singularity.
        </p>
      </div>

      {/* Quick support info cards */}
      <div className="grid sm:grid-cols-3 gap-px bg-foreground/15 border border-foreground/15 mb-14">
        <div className="bg-card/80 p-6">
          <Mail className="w-5 h-5 text-accent mb-3" />
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1">E-mail direto</div>
          <div className="flex items-center gap-2">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="text-sm font-medium text-foreground hover:text-accent transition-colors"
            >
              {SUPPORT_EMAIL}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copiar e-mail de suporte"
              className="text-muted-foreground hover:text-accent transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        <div className="bg-card/80 p-6">
          <Clock className="w-5 h-5 text-accent mb-3" />
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1">Horário de atendimento</div>
          <div className="text-sm font-medium text-foreground">Seg a Sex · 09h às 18h (BRT)</div>
        </div>

        <div className="bg-card/80 p-6">
          <MessageSquare className="w-5 h-5 text-accent mb-3" />
          <div className="text-xs font-mono text-muted-foreground uppercase mb-1">Tempo médio</div>
          <div className="text-sm font-medium text-foreground">Até 1 dia útil</div>
        </div>
      </div>

      {/* FAQ */}
      <section id="faq" className="mb-16">
        <h2 className="font-display text-3xl text-foreground mb-6">Dúvidas frequentes</h2>
        <div className="border border-foreground/15 divide-y divide-foreground/10 bg-card/50">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-foreground/[0.02] transition-colors cursor-pointer"
                >
                  <span className="font-medium text-foreground">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-accent shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-muted-foreground leading-relaxed">
                    {item.a}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Contact Form */}
      <section id="contato" className="border border-foreground/15 bg-card/70 p-8 sm:p-10">
        <h2 className="font-display text-3xl text-foreground mb-2">Enviar mensagem ao suporte</h2>
        <p className="text-sm text-muted-foreground mb-8">
          Preencha os campos abaixo para abrir seu e-mail já formatado para nossa equipe.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-mono text-muted-foreground uppercase mb-2">
                Seu nome
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ex: Maria Silva"
                className="w-full bg-background border border-foreground/15 px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-muted-foreground uppercase mb-2">
                Seu e-mail
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="voce@empresa.com"
                className="w-full bg-background border border-foreground/15 px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-muted-foreground uppercase mb-2">
              Assunto
            </label>
            <select
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              className="w-full bg-background border border-foreground/15 px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors"
            >
              <option value="Dúvida geral">Dúvida geral</option>
              <option value="Instalação ou atualização">Instalação ou atualização</option>
              <option value="CRM e Equipe">CRM e Equipe</option>
              <option value="Reportar um bug">Reportar um bug</option>
              <option value="Planos e faturamento">Planos e faturamento</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-mono text-muted-foreground uppercase mb-2">
              Mensagem
            </label>
            <textarea
              rows={4}
              required
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              placeholder="Descreva como podemos ajudar..."
              className="w-full bg-background border border-foreground/15 px-4 py-3 text-sm text-foreground focus:outline-none focus:border-accent transition-colors resize-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              type="submit"
              className="bg-accent hover:bg-accent/90 text-accent-foreground font-medium px-8 h-12 text-sm rounded-full transition-all cursor-pointer"
            >
              Enviar para o suporte
            </button>
            {submitted && (
              <span className="text-xs font-mono text-emerald-400">
                Cliente de e-mail aberto! Se preferir, envie direto para {SUPPORT_EMAIL}.
              </span>
            )}
          </div>
        </form>
      </section>
    </main>
  )
}
