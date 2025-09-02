import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from '../../hooks/useTranslations';
import '../../styles/Home/index.css';

export const Faq: React.FC = () => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  // Agora o conteúdo vem das traduções
  const faqData = [
    { question: t('faq1Question') || 'Como posso começar a usar a plataforma?', answer: t('faq1Answer') || 'Você pode criar uma conta gratuita e começar a gerenciar seus projetos em nuvem imediatamente.' },
    { question: t('faq2Question') || 'A plataforma é segura?', answer: t('faq2Answer') || 'Sim! Usamos criptografia avançada e práticas de segurança para proteger todos os dados dos usuários.' },
    { question: t('faq3Question') || 'Quais planos estão disponíveis?', answer: t('faq3Answer') || 'Oferecemos planos Básico, Pro, Business e Enterprise, cada um adaptado a diferentes necessidades.' },
    { question: t('faq4Question') || 'Posso integrar com outras ferramentas?', answer: t('faq4Answer') || 'Sim, nossa plataforma permite integrações com diversas ferramentas populares de produtividade.' },
  ];

  return (
    <section className="faq-section" id="faqs">
      <h2 className="section-main-title">
        {t('faqTitle') || 'Perguntas'} <span className="text-emerald-600">{t('faqHighlight') || 'Frequentes'}</span>
      </h2>
      <p className="section-description">
        {t('faqSubtitle') || 'Tire suas dúvidas rapidamente com as respostas abaixo.'}
      </p>

      <div className="faq-grid">
        {faqData.map((item, index) => (
          <div
            key={index}
            className={`faq-item ${activeIndex === index ? 'active' : ''}`}
            onClick={() => toggleFaq(index)}
          >
            <div className="faq-question">
              {item.question}
              <span className="faq-toggle">{activeIndex === index ? '-' : '+'}</span>
            </div>

            <AnimatePresence>
              {activeIndex === index && (
                <motion.div
                  className="faq-answer"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                >
                  <p>{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};
