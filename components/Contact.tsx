'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, Send, MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Здесь будет отправка формы
    console.log('Form submitted:', formData);
    alert('Спасибо! Я свяжусь с вами в ближайшее время.');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="контакты" className="relative py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 via-black to-black" />
      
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
            Свяжитесь со мной
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-bold mb-6">
            Готовы <span className="gradient-text">начать проект?</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Обсудим ваш проект и создадим сайт, который будет работать на результат.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-bold mb-6">Давайте обсудим ваш проект</h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                Каждый проект начинается с разговора. Расскажите о своих целях, 
                и я предложу решение, которое будет работать именно для вашего бизнеса.
              </p>
            </div>

            <div className="space-y-6">
              {[
                { icon: Mail, label: 'Email', value: 'hello@portfolio.dev', link: 'mailto:hello@portfolio.dev' },
                { icon: Phone, label: 'Телефон', value: '+7 (XXX) XXX-XX-XX', link: 'tel:+7XXXXXXXXXX' },
                { icon: MessageCircle, label: 'Telegram', value: '@your_telegram', link: 'https://t.me/your_telegram' },
              ].map((contact, i) => (
                <motion.a
                  key={contact.label}
                  href={contact.link}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-4 glass-effect p-6 rounded-2xl group"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <contact.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-sm text-gray-400 mb-1">{contact.label}</div>
                    <div className="font-semibold group-hover:text-purple-400 transition-colors">
                      {contact.value}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-effect p-6 rounded-2xl"
            >
              <div className="text-sm text-gray-400 mb-2">Среднее время ответа</div>
              <div className="text-2xl font-bold gradient-text">2 часа</div>
              <div className="text-sm text-gray-400 mt-2">Обычно отвечаю в течение рабочего дня</div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="glass-effect p-8 rounded-3xl space-y-6"
          >
            <div>
              <label htmlFor="name" className="block text-sm font-semibold mb-2">
                Ваше имя
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-semibold mb-2">
                Email
              </label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors"
                required
              />
            </div>

            <div>
              <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                Телефон (необязательно)
              </label>
              <input
                type="tel"
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors"
              />
            </div>

            <div>
              <label htmlFor="message" className="block text-sm font-semibold mb-2">
                Расскажите о проекте
              </label>
              <textarea
                id="message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-purple-500 focus:outline-none transition-colors resize-none"
                required
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500 text-white font-semibold text-lg flex items-center justify-center gap-2"
            >
              Отправить сообщение
              <Send className="w-5 h-5" />
            </motion.button>

            <p className="text-xs text-gray-500 text-center">
              Отправляя форму, вы соглашаетесь с обработкой персональных данных
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
