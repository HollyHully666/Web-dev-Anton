'use client';

import { motion } from 'framer-motion';
import { ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Установка кондиционеров в Ставрополе',
    category: 'landing',
    description: 'Лендинг для компании по установке и обслуживанию кондиционеров. Современный дизайн, удобная форма заявки.',
    image: '/api/placeholder/600/400',
    gradient: 'from-cyan-500 to-blue-500',
    results: ['Адаптивный дизайн', 'Форма заявки', 'SEO-оптимизация'],
    url: 'https://stav-split.vercel.app/',
  },
  {
    id: 2,
    title: 'Натяжные потолки в Краснодаре',
    category: 'landing',
    description: 'Лендинг для компании по установке натяжных потолков. Профессиональный дизайн, калькулятор стоимости, форма заявки.',
    image: '/api/placeholder/600/400',
    gradient: 'from-emerald-500 to-teal-500',
    results: ['Адаптивный дизайн', 'Калькулятор стоимости', 'SEO-оптимизация'],
    url: 'https://kuban-potolki.vercel.app/',
  },
];

export default function Portfolio() {

  return (
    <section id="портфолио" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black to-purple-900/30" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 rounded-full glass-effect text-sm font-semibold mb-6"
          >
            Мои работы
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            Портфолио, которое <span className="gradient-text">говорит само за себя</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            Каждый проект — это не просто сайт. Это инструмент, который приносит результат.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.a
              key={project.id}
              href={project.url || '#'}
              target={project.url ? '_blank' : undefined}
              rel={project.url ? 'noopener noreferrer' : undefined}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -10 }}
              className="group relative glass-effect rounded-3xl overflow-hidden cursor-pointer block"
            >
              <div className={`h-64 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-6xl opacity-30">💻</div>
                </div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center"
                >
                  <ExternalLink className="w-12 h-12 text-white mb-4" />
                  <p className="text-white font-semibold">Посмотреть проект</p>
                </motion.div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-gray-400 mb-4 text-sm leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.results.map((result) => (
                    <span
                      key={result}
                      className="px-3 py-1 rounded-full bg-purple-500/20 text-purple-300 text-xs"
                    >
                      {result}
                    </span>
                  ))}
                </div>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="flex items-center gap-2 text-purple-400 font-semibold text-sm group"
                >
                  Подробнее
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
