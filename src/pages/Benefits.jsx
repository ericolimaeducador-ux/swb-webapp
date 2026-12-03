import React from 'react';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { 
  Shield, Heart, Droplets, Thermometer,
  Clock, RefreshCcw, ClipboardCheck, Users,
  TrendingDown, Calculator, PiggyBank, BarChart3,
  ArrowRight, CheckCircle
} from 'lucide-react';

const clinicalBenefits = [
  {
    icon: Shield,
    title: "Função",
    description: "Barreira física projetada para bloquear o fluxo de fezes até a região sacral, onde costuma estar o curativo."
  },
  {
    icon: Droplets,
    title: "Indicação",
    description: "Adultos incontinentes, acamados e dependentes de fralda, com fezes dos tipos 1 a 6 da Escala de Bristol."
  },
  {
    icon: Heart,
    title: "Limite",
    description: "Não indicado para fezes líquidas (Bristol 7) ou diarreia (3 ou mais evacuações amolecidas em 24 h): não há comprovação de desempenho."
  },
  {
    icon: Thermometer,
    title: "O que o SWB não faz",
    description: "Não trata nem previne lesão por pressão, dermatite ou infecção. Não substitui o curativo nem os cuidados com a pele."
  }
];

const operationalBenefits = [
  {
    icon: RefreshCcw,
    title: "Acessório à Fralda",
    description: "Colocado na troca de fralda e mantido pela fralda fechada por cima. Sem adesivo, sem balão, sem inserção retal."
  },
  {
    icon: Clock,
    title: "Troca",
    description: "Junto com a fralda, no máximo a cada 6 horas, e sempre que houver evacuação ou diurese. Uso único."
  },
  {
    icon: ClipboardCheck,
    title: "Protocolo de Uso",
    description: "Protocolo e treinamento da equipe disponíveis sob solicitação, para padronizar seleção de pacientes, encaixe e troca."
  },
  {
    icon: Users,
    title: "Contraindicações",
    description: "Alergia a poliuretano e lesões sacrais extensas que cheguem à região anal."
  }
];

const economicBenefits = [
  {
    icon: PiggyBank,
    title: "Preço de uma Espuma Sacral",
    description: "R$ 315,00 a R$ 499,00 por unidade nas atas de registro de preço da Prefeitura de São Paulo (nº 925/2025 e nº 221/2026-SMS.G)."
  },
  {
    icon: Calculator,
    title: "Tempo por Curativo",
    description: "2,8 a 9,9 minutos de enfermagem por curativo de lesão por pressão, conforme o estágio (Lima AFC et al., Rev Bras Enferm 2016)."
  },
  {
    icon: BarChart3,
    title: "Meça na sua Unidade",
    description: "Registre quantas trocas de curativo sacral foram causadas por fezes: é o dado que mostra o custo do problema na sua instituição."
  },
  {
    icon: TrendingDown,
    title: "Sem Promessa de Economia",
    description: "Não há estudo que meça trocas evitadas com o SWB. Qualquer estimativa de economia é cenário, não resultado."
  }
];

function BenefitCard({ benefit, index, color }) {
  const colorClasses = {
    blue: 'from-[#0066B3] to-[#004080]',
    green: 'from-[#00A878] to-[#008f66]',
    purple: 'from-purple-600 to-purple-700'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="h-full bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${colorClasses[color]} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
          <benefit.icon className="w-7 h-7 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
        <p className="text-gray-700 leading-relaxed">{benefit.description}</p>
      </div>
    </motion.div>
  );
}

function BenefitSection({ title, subtitle, benefits, color, bgColor }) {
  return (
    <section className={`py-20 ${bgColor}`}>
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto">{subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <BenefitCard key={index} benefit={benefit} index={index} color={color} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Benefits() {
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Como funciona, indicação e limites | SWB Brasil</title>
        <meta name="description" content="Função, indicação, limites e troca do SWB, e dados públicos sobre o custo do curativo sacral." />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Como funciona, indicação e limites | SWB Brasil" />
        <meta property="og:description" content="Função, indicação, limites e troca do SWB, e dados públicos sobre o custo do curativo sacral." />
        <meta property="og:image" content="https://swbbrasil.com.br/og-image.png" />
      </Helmet>
      {/* Hero */}
      <section className="relative py-24 bg-gradient-to-br from-[#0066B3] via-[#004080] to-[#002855] overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00A878]/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="inline-block bg-white/10 text-white px-4 py-2 rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
              Função, indicação e limites
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Como o SWB
              <span className="text-[#00A878]"> funciona e onde não usar</span>
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              O que a instrução de uso e o fabricante orientam, e o que se sabe sobre o custo do problema.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Clinical Benefits */}
      <BenefitSection
        title="Função e indicação"
        subtitle="Conforme a instrução de uso e a orientação do fabricante"
        benefits={clinicalBenefits}
        color="blue"
        bgColor="bg-white"
      />

      {/* Operational Benefits */}
      <BenefitSection
        title="Uso na rotina"
        subtitle="Como aplicar e quando trocar"
        benefits={operationalBenefits}
        color="green"
        bgColor="bg-gray-50"
      />

      {/* Economic Benefits */}
      <BenefitSection
        title="O custo do problema"
        subtitle="Dados públicos, sem promessa de economia"
        benefits={economicBenefits}
        color="purple"
        bgColor="bg-white"
      />

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-r from-gray-900 to-gray-800">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {[
              { value: '30', label: 'unidades por caixa' },
              { value: '≤ 6 h', label: 'troca, ou a cada evacuação ou diurese' },
              { value: '1', label: 'uso único' },
              { value: 'Classe I', label: 'dispositivo médico' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <p className="text-5xl font-bold text-[#00A878] mb-2">{stat.value}</p>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-[#0066B3] to-[#004080]">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Quer avaliar o SWB?
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
              Solicite amostras, protocolo de uso e treinamento para a sua equipe.
            </p>
            <Link to={createPageUrl('Marketplace')}>
              <Button 
                size="lg" 
                className="bg-[#00A878] hover:bg-[#008f66] text-white font-semibold px-10 py-7 text-lg rounded-xl shadow-lg"
              >
                Solicitar Orçamento
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
