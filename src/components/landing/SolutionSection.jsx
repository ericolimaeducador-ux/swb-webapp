import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Layers, Clock, Heart, CheckCircle } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: "Barreira Física",
    description: "Peça de espuma de poliuretano projetada para bloquear o fluxo de fezes até a região sacral."
  },
  {
    icon: Layers,
    title: "Formato Anatômico",
    description: "Encaixa na fenda interglútea, com a primeira saliência junto ao ânus, sem cobrir a abertura, e a depressão central sobre o cóccix."
  },
  {
    icon: Clock,
    title: "Posicionado Antes",
    description: "Colocado na troca de fralda, antes da próxima evacuação, e mantido pela fralda fechada por cima. Sem adesivo."
  },
  {
    icon: Heart,
    title: "Apoio aos Protocolos",
    description: "Integra-se às rotinas institucionais de higiene, troca de fraldas e manejo de curativos sacrais."
  }
];

export default function SolutionSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#F8FAFC] to-white relative overflow-hidden">
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0066B3]/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block bg-[#0066B3]/10 text-[#0066B3] px-4 py-2 rounded-full text-sm font-semibold mb-4">
              A Solução
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              SWB: uma barreira
              <span className="text-[#0066B3]"> no caminho das fezes</span>
            </h2>
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Dispositivo Protetor Descartável para Barreira Sacral Adulto, usado como acessório à fralda.
              Uso único, sem balão e sem inserção retal.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#0066B3]/10 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-[#0066B3]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-1">{feature.title}</h3>
                    <p className="text-gray-700 text-sm">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#0066B3]/20 to-[#00A878]/20 rounded-3xl blur-2xl" />
            <div className="relative bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
              <picture>
                <source srcSet="/2.webp" type="image/webp" />
                <img
                  src="/2.png"
                  alt="SWB encaixado na fenda interglútea de um manequim de simulação"
                  loading="lazy"
                  className="w-full h-auto"
                />
              </picture>
              <div className="p-6">
                <p className="text-xs text-gray-500 mb-4">Demonstração em manequim de simulação.</p>
                <div className="flex flex-wrap gap-2 mb-5">
                  {['ANVISA 80220130014', 'Classe I', 'Uso único', 'Troca em até 6 h', 'Bristol 1 a 6'].map((tag) => (
                    <span key={tag} className="rounded-full bg-[#0066B3]/10 px-3 py-1 text-xs font-semibold text-[#004080]">{tag}</span>
                  ))}
                </div>
                <a
                  href="/arquivos/SWB_Instrucoes_de_uso.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl bg-[#0066B3] px-5 py-3 text-sm font-semibold text-white hover:bg-[#004080] transition-colors"
                >
                  Ver resumo da instrução de uso
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
