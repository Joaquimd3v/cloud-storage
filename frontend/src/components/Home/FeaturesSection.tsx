import React, { useEffect, useState } from 'react';
import { FaCloud,FaUsers, FaLock } from 'react-icons/fa';
import { IoIosRocket } from 'react-icons/io';
import { useTranslation } from '../../hooks/useTranslations';

// Tipagem explícita para cada item da feature
interface FeatureItem {
  icon: React.ReactNode;
  titleKey: keyof typeof import('../../translations').translations['pt'];
  descriptionKey: keyof typeof import('../../translations').translations['pt'];
}

// Array de features
const FEATURES: FeatureItem[] = [
  { icon: <FaCloud />, titleKey: 'featureCloud', descriptionKey: 'featureCloudDesc' },
  { icon: <FaLock />, titleKey: 'featureSecurity', descriptionKey: 'featureSecurityDesc' },
  { icon: <IoIosRocket />, titleKey: 'featurePerformance', descriptionKey: 'featurePerformanceDesc' },
  { icon: <FaUsers />, titleKey: 'featureTeam', descriptionKey: 'featureTeamDesc' },
];

const FeaturesSection: React.FC = () => {
  const { t } = useTranslation();
  const [visibleIndexes, setVisibleIndexes] = useState<number[]>([]);

  useEffect(() => {
    const timer = setTimeout(() => setVisibleIndexes([0, 1, 2, 3]), 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="features-section" id="features">
      <h2 className="section-main-title">
        {t('featuresTitle')} <span className="text-emerald-600">{t('featuresHighlight')}</span>
      </h2>
      <p className="section-description">{t('featuresSubtitle')}</p>

      <div className="features-grid">
        {FEATURES.map((item, idx) => (
          <div
            key={idx}
            className={`feature-card ${visibleIndexes.includes(idx) ? 'visible' : ''}`}
          >
            <div className="feature-icon">{item.icon}</div>
            <h3 className="feature-title">{t(item.titleKey)}</h3>
            <p className="feature-description">{t(item.descriptionKey)}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;
