import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Heart, ClipboardCheck, Users } from 'lucide-react';

const impacts = [
  {
    icon: ClipboardCheck,
    title: "Para quem é indicado",
    description: "Adultos incontinentes, acamados e dependentes de fralda, com fezes dos tipos 1 a 6 da Escala de Bristol.",
    stat: "Bristol 1–6",
    statLabel: "indicação do fabricante"
  },
  {
    icon: Heart,
    title: "Onde não usar",
    description: "Fezes líquidas (Bristol 7) ou diarreia (3 ou mais evacuações amolecidas em 24 h), alergia a poliuretano e lesões sacrais extensas que cheguem à região anal.",
    stat: "Bristol 7",
    statLabel: "não indicado"
  },
  {
    icon: Clock,
    title: "Quando trocar",
    description: "Junto com a fralda, no máximo a cada 6 horas, e sempre que houver evacuação ou diurese. Uso único.",
    stat: "≤ 6 h",
    statLabel: "intervalo máximo"
  },
  {
    icon: Users,
    title: "Padronização",
    description: "Protocolo de uso e treinamento da equipe disponíveis sob solicitação, para que todos apliquem da mesma forma.",
    stat: "POP",
    statLabel: "sob solicitação"
  }
];

export default function NursingImpactSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 right-0 w-80 h-80 bg-[#00A878]/5 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-[#00A878]/10 text-[#00A878] px-4 py-2 rounded-full text-sm font-semibold mb-4">
            Uso na rotina de enfermagem
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Indicação, limites
            <span className="text-[#00A878]"> e troca</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            O que a equipe precisa saber antes de usar, conforme a instrução de uso e as orientações do fabricante.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {impacts.map((impact, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="h-full bg-gradient-to-b from-[#F8FAFC] to-white border border-gray-100 rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#00A878]/10 flex items-center justify-center mb-5 group-hover:bg-[#00A878] transition-colors">
                  <impact.icon className="w-8 h-8 text-[#00A878] group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{impact.title}</h3>
                <p className="text-gray-700 text-sm mb-6 leading-relaxed">{impact.description}</p>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-3xl font-bold text-[#00A878]">{impact.stat}</p>
                  <p className="text-gray-700 text-sm">{impact.statLabel}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-gray-600">
          O SWB é uma barreira contra a contaminação por fezes. Não trata nem previne lesão por pressão, dermatite ou infecção.
        </p>
      </div>
    </section>
  );
}