import React, { useEffect, useState } from 'react'
import { Navigation } from './components/Navigation'
import { HeroSection } from './components/HeroSection'
import { FeaturesSection } from './components/FeaturesSection'
import { HowItWorksSection } from './components/HowItWorksSection'
import { InfrastructureSection } from './components/InfrastructureSection'
import { MetricsSection } from './components/MetricsSection'
import { IntegrationsSection } from './components/IntegrationsSection'
import { SecuritySection } from './components/SecuritySection'
import { AutomationShowcaseSection } from './components/AutomationShowcaseSection'
import { TestimonialsSection } from './components/TestimonialsSection'
import { PricingSection } from './components/PricingSection'
import { CtaSection } from './components/CtaSection'
import { FooterSection } from './components/FooterSection'
import { PrivacyPage } from './components/PrivacyPage'
import { SupportPage } from './components/SupportPage'

function resolvePage(pathname) {
  if (pathname.startsWith('/privacidade')) return '/privacidade'
  if (pathname.startsWith('/suporte')) return '/suporte'
  return '/'
}

export default function App() {
  const [page, setPage] = useState(() => resolvePage(window.location.pathname))

  useEffect(() => {
    const onPop = () => {
      setPage(resolvePage(window.location.pathname))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (path, hash = '') => {
    window.history.pushState({}, '', path + hash)
    setPage(path)
    if (hash) {
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground noise-overlay">
      <Navigation onNavigate={navigate} currentPage={page} />

      {page === '/privacidade' ? (
        <PrivacyPage onBack={() => navigate('/')} />
      ) : page === '/suporte' ? (
        <SupportPage onBack={() => navigate('/')} />
      ) : (
        <main>
          <HeroSection />
          <FeaturesSection />
          <HowItWorksSection />
          <InfrastructureSection />
          <MetricsSection />
          <IntegrationsSection />
          <SecuritySection onNavigate={navigate} />
          <AutomationShowcaseSection onNavigate={navigate} />
          <TestimonialsSection />
          <PricingSection />
          <CtaSection onNavigate={navigate} />
        </main>
      )}

      <FooterSection onNavigate={navigate} currentPage={page} />
    </div>
  )
}
