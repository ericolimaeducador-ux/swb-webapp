import React from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSection from '../components/landing/HeroSection';
import ProblemSection from '../components/landing/ProblemSection';
import SolutionSection from '../components/landing/SolutionSection';
import NursingImpactSection from '../components/landing/NursingImpactSection';
import EconomicImpactSection from '../components/landing/EconomicImpactSection';
import ScienceSection from '../components/landing/ScienceSection';
import AudienceSection from '../components/landing/AudienceSection';
import CTASection from '../components/landing/CTASection';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>SWB Brasil | Barreira sacral contra a contaminação por fezes</title>
        <meta name="description" content="SWB: dispositivo descartável de espuma projetado para bloquear o fluxo de fezes até a região sacral em adultos incontinentes, acamados e dependentes de fralda. ANVISA 80220130014." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="SWB Brasil | Barreira sacral contra a contaminação por fezes" />
        <meta property="og:description" content="SWB: dispositivo descartável de espuma projetado para bloquear o fluxo de fezes até a região sacral em adultos incontinentes, acamados e dependentes de fralda. ANVISA 80220130014." />
        <meta property="og:image" content="https://swbbrasil.com.br/og-image.png" />
      </Helmet>
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <NursingImpactSection />
      <EconomicImpactSection />
      <ScienceSection />
      <AudienceSection />
      <CTASection />
    </div>
  );
}