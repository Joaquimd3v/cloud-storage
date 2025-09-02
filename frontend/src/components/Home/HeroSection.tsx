import React from 'react';
import { useTranslation } from '../../hooks/useTranslations';
import { useNavigate } from 'react-router-dom';

const HeroSection: React.FC = () => {
  const { t } = useTranslation();
  const navigate = useNavigate(); // hook do react-router-dom

  const handleStart = () => {
    navigate('/pricing'); // redireciona para a página de Pricing
  };

  return (
    <section className="hero-section">
      <div className="hero-blob hero-blob-1"></div>
      <div className="hero-blob hero-blob-2"></div>

      <div className="hero-country-badge">
        🇧🇷 {t('countryBadge') || 'Sediada no Brasil'}
      </div>

      <h1 className="hero-title">
        {t('welcomeTo') || 'Bem-vindo ao'}{' '}
        <span className="text-emerald-600">Cloudfly</span>
      </h1>

      <p className="hero-subtitle">
        {t('heroSubtitle') ||
          'Sua plataforma de gestão em nuvem, rápida, segura e moderna.'}
      </p>

      <div className="hero-actions">
        <button className="hero-cta-button" onClick={handleStart}>
          {t('heroCta') || 'Começar'}
        </button>
        <button className="hero-learn-more-button">
          {t('heroLearnMore') || 'Saiba mais'}
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
