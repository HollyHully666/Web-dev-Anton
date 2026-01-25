'use client';

import { motion } from 'framer-motion';
import { Code, Rocket, Target, Zap } from 'lucide-react';

const skills = [
  { name: 'HTML/CSS', level: 95, color: 'from-orange-500 to-red-500' },
  { name: 'JavaScript/TypeScript', level: 90, color: 'from-yellow-500 to-orange-500' },
  { name: 'React/Next.js', level: 92, color: 'from-blue-500 to-cyan-500' },
  { name: 'Адаптивный дизайн', level: 98, color: 'from-purple-500 to-pink-500' },
  { name: 'SEO оптимизация', level: 85, color: 'from-green-500 to-emerald-500' },
  { name: 'Конверсия', level: 88, color: 'from-pink-500 to-rose-500' },
];

const values = [
  {
    icon: Target,
    title: 'Фокус на результат',
    description: 'Каждый сайт создается с одной целью — приносить результат вашему бизнесу.',
  },
  {
    icon: Zap,
    title: 'Скорость',
    description: 'От идеи до запуска за 7 дней. Быстро, но без компромиссов в качестве.',
  },
  {
    icon: Rocket,
    title: 'Современные технологии',
    description: 'Использую только актуальные инструменты и подходы веб-разработки.',
  },
  {
    icon: Code,
    title: 'Чистый код',
    description: 'Код, который легко поддерживать и масштабировать. Надолго.',
  },
];

export default function About() {
  return (
    <section id="о-себе" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/20 to-black" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 rounded-full glass-effect text-sm font-semibold mb-6"
          >
            О себе
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            Веб-разработчик, который <span className="gradient-text">понимает бизнес</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Я не просто создаю сайты. Я создаю инструменты, которые помогают бизнесу расти. 
            Каждый проект — это не просто код, это решение конкретной бизнес-задачи.
          </p>
        </motion.div>

        {/* Main content */}
        <div className="grid md:grid-cols-2 gap-12 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold mb-6">Мой подход</h3>
            <p className="text-gray-300 leading-relaxed text-lg">
              Специализируюсь на создании сайтов-визиток и лендингов, которые не просто красиво выглядят, 
              но и реально работают на результат. Каждый элемент продуман с точки зрения конверсии и UX.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              Я понимаю, что для бизнеса важна не только красота, но и эффективность. Поэтому в каждом проекте 
              я сочетаю современный дизайн с проверенными маркетинговыми практиками.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              Мои сайты адаптивны, быстры, оптимизированы для поисковых систем и готовы приносить вам клиентов 
              с первого дня запуска.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold mb-6">Навыки</h3>
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="font-semibold">{skill.name}</span>
                  <span className="text-sm text-gray-400">{skill.level}%</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, i) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass-effect p-6 rounded-2xl"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center mb-4">
                <value.icon className="w-6 h-6 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-2">{value.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
