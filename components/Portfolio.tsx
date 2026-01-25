'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ExternalLink, ArrowRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: 'Лендинг для онлайн-школы',
    category: 'landing',
    description: 'Увеличили конверсию на 340%. Страница захвата с формой записи и автоматизацией.',
    image: '/api/placeholder/600/400',
    gradient: 'from-purple-500 to-pink-500',
    results: ['+340% конверсия', '7 дней разработки', 'Полная автоматизация'],
    url: null,
  },
  {
    id: 2,
    title: 'Сайт-визитка для студии дизайна',
    category: 'visiting',
    description: 'Премиум дизайн с интерактивным портфолио. Показывает работы в лучшем свете.',
    image: '/api/placeholder/600/400',
    gradient: 'from-blue-500 to-cyan-500',
    results: ['Премиум дизайн', 'Интерактивное портфолио', 'Быстрая загрузка'],
    url: null,
  },
  {
    id: 3,
    title: 'Лендинг для фитнес-клуба',
    category: 'landing',
    description: 'Яркий дизайн, онлайн-запись, интеграция с календарем. Конверсия выросла в 5 раз.',
    image: '/api/placeholder/600/400',
    gradient: 'from-green-500 to-emerald-500',
    results: ['x5 конверсия', 'Онлайн-запись', 'Интеграция с CRM'],
    url: null,
  },
  {
    id: 4,
    title: 'Сайт для юридической компании',
    category: 'visiting',
    description: 'Профессиональный дизайн, удобная навигация, доверительный стиль.',
    image: '/api/placeholder/600/400',
    gradient: 'from-orange-500 to-red-500',
    results: ['Профессиональный стиль', 'Удобная навигация', 'SEO-оптимизация'],
    url: null,
  },
  {
    id: 5,
    title: 'Лендинг для курсов',
    category: 'landing',
    description: 'Продающая страница с тарифами, отзывами и формой оплаты. Высокая конверсия.',
    image: '/api/placeholder/600/400',
    gradient: 'from-indigo-500 to-purple-500',
    results: ['Высокая конверсия', 'Интеграция оплаты', 'A/B тестирование'],
    url: null,
  },
  {
    id: 6,
    title: 'Сайт для кафе',
    category: 'visiting',
    description: 'Меню онлайн, бронирование столиков, интеграция с доставкой.',
    image: '/api/placeholder/600/400',
    gradient: 'from-pink-500 to-rose-500',
    results: ['Онлайн-меню', 'Бронирование', 'Интеграция доставки'],
    url: null,
  },
  {
    id: 7,
    title: 'Установка кондиционеров в Ставрополе',
    category: 'landing',
    description: 'Лендинг для компании по установке и обслуживанию кондиционеров. Современный дизайн, удобная форма заявки.',
    image: '/api/placeholder/600/400',
    gradient: 'from-cyan-500 to-blue-500',
    results: ['Адаптивный дизайн', 'Форма заявки', 'SEO-оптимизация'],
    url: 'https://stav-split.vercel.app/',
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState('all');

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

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

          {/* Filter */}
          <div className="flex justify-center gap-4 flex-wrap">
            {['all', 'landing', 'visiting'].map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-semibold transition-all ${
                  filter === cat
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                    : 'glass-effect text-gray-400 hover:text-white'
                }`}
              >
                {cat === 'all' ? 'Все работы' : cat === 'landing' ? 'Лендинги' : 'Сайты-визитки'}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, i) => (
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
