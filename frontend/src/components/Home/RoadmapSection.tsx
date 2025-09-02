import React from 'react';
import { useTranslation } from '../../hooks/useTranslations';
import '../../styles/Home/index.css';

interface RoadmapItem {
  year: string;
  titleKey: keyof typeof import('../../translations').translations['pt'];
  descriptionKey: keyof typeof import('../../translations').translations['pt'];
}

const roadmapData: RoadmapItem[] = [
  { year: '2026', titleKey: 'roadmap2026Title', descriptionKey: 'roadmap2026Desc' },
  { year: '2027', titleKey: 'roadmap2027Title', descriptionKey: 'roadmap2027Desc' },
  { year: '2028', titleKey: 'roadmap2028Title', descriptionKey: 'roadmap2028Desc' },
];

const RoadmapSection: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="roadmap-section">
      <h2 className="section-title">
        {t('roadmapTitle') || 'Próximos'}{' '}
        <span className="highlight">{t('roadmapHighlight') || 'Recursos'}</span>
      </h2>

      <div className="roadmap-container">
        {roadmapData.map((item, idx) => (
          <div key={idx} className="roadmap-card">
            <div className="roadmap-year">{item.year}</div>
            <h3 className="roadmap-title">{t(item.titleKey)}</h3>
            <p className="roadmap-desc">{t(item.descriptionKey)}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RoadmapSection;
