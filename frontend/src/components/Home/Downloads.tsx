import React from 'react';
import { FaWindows, FaApple, FaLinux, FaAndroid, FaMobileAlt } from 'react-icons/fa';
import '../../styles/Home/index.css';
import { useTranslation } from '../../hooks/useTranslations';

type DownloadKey = 'windows' | 'macOS' | 'linux' | 'android' | 'ios';

interface DownloadOption {
  icon: React.ReactNode;
  nameKey: DownloadKey; // chave válida de tradução
  link: string;
}

const downloadOptions: DownloadOption[] = [
  { icon: <FaWindows size={40} color="#0a66c2" />, nameKey: 'windows', link: '/downloads/windows' },
  { icon: <FaApple size={40} color="#000000" />, nameKey: 'macOS', link: '/downloads/mac' },
  { icon: <FaLinux size={40} color="rgba(0, 0, 0, 1)" />, nameKey: 'linux', link: '/downloads/linux' },
  { icon: <FaAndroid size={40} color="#3ddc84" />, nameKey: 'android', link: '/downloads/android' },
  { icon: <FaMobileAlt size={40} color="#10b981" />, nameKey: 'ios', link: '/downloads/ios' },
];

export const Downloads: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="downloads-section" id="downloads">
      <h2 className="section-main-title">
        {t('downloadTitle') || 'Baixe a'} <span className="text-emerald-600">{t('downloadHighlight') || 'Plataforma'}</span>
      </h2>
      <p className="section-description">
        {t('downloadSubtitle') || 'Disponível para Windows, macOS, Linux e dispositivos móveis.'}
      </p>
      <div className="downloads-grid">
        {downloadOptions.map((option, idx) => (
          <a
            key={idx}
            href={option.link}
            className="download-card"
            target="_blank"
            rel="noopener noreferrer"
          >
            {option.icon}
            <span>{t(option.nameKey)}</span> {/* aqui o TypeScript agora entende que é seguro */}
          </a>
        ))}
      </div>
    </section>
  );
};
