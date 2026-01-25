'use client';

import { motion } from 'framer-motion';
import { Target, Zap, TrendingUp, Users, Clock, Award } from 'lucide-react';

const services = [
  {
    icon: Target,
    title: 'Сайты-визитки',
    description: 'Компактные и мощные сайты, которые представляют ваш бизнес профессионально. Каждая деталь работает на вашу репутацию.',
    features: ['Адаптивный дизайн', 'SEO-оптимизация', 'Интеграция с CRM', 'Аналитика'],
    gradient: 'from-purple-500 to-pink-500',
    delay: 0.1,
  },
  {
    icon: Zap,
    title: 'Лендинги',
    description: 'Одностраничные сайты с фокусом на конверсию. Превращаем посетителей в клиентов с помощью психологии и дизайна.',
    features: ['Высокая конверсия', 'A/B тестирование', 'Формы захвата', 'Интеграция с рекламой'],
    gradient: 'from-blue-500 to-cyan-500',
    delay: 0.2,
    featured: true,
  },
  {
    icon: TrendingUp,
    title: 'Оптимизация',
    description: 'Превращаем ваш существующий сайт в мощный инструмент продаж. Ускоряем, улучшаем, увеличиваем конверсию.',
    features: ['Аудит производительности', 'Рефакторинг кода', 'UX/UI улучшения', 'Техподдержка'],
    gradient: 'from-green-500 to-emerald-500',
    delay: 0.3,
  },
];

const stats = [
  { icon: Users, value: '100%', label: 'Довольных клиентов' },
  { icon: Clock, value: '7 дней', label: 'Средний срок разработки' },
  { icon: Award, value: '50+', label: 'Успешных проектов' },
];

export default function Services() {
  return (
    <section id="услуги" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-900/20 to-black" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 rounded-full glass-effect text-sm font-semibold mb-6"
          >
            Что я делаю
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="gradient-text">Услуги</span>, которые работают
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Не просто создаю сайты. Создаю инструменты, которые приносят результат вашему бизнесу.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay, duration: 0.6 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative glass-effect p-8 rounded-3xl ${
                service.featured ? 'md:scale-110 border-2 border-purple-500' : ''
              }`}
            >
              {service.featured && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-semibold">
                  Популярно
                </div>
              )}
              
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.gradient} flex items-center justify-center mb-6`}>
                <service.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">{service.description}</p>
              
              <ul className="space-y-3">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`} />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 max-w-3xl mx-auto"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: 'spring' }}
              whileHover={{ scale: 1.1 }}
              className="text-center glass-effect p-4 sm:p-6 rounded-2xl overflow-hidden"
            >
              <stat.icon className="w-6 h-6 sm:w-8 sm:h-8 mx-auto mb-3 text-purple-400" />
              <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1 break-words whitespace-normal">{stat.value}</div>
              <div className="text-xs sm:text-sm text-gray-400 break-words whitespace-normal leading-tight">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
