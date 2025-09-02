import React from 'react';
import { Link } from 'react-router-dom';
import { FaSun, FaMoon, FaCloud } from 'react-icons/fa';
import { useTheme } from '../../hooks/useTheme';
import { useLanguage } from '../../hooks/useLanguage';
import { useTranslation } from '../../hooks/useTranslations';

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, changeLanguage } = useLanguage();
  const { t } = useTranslation();

  const languages: ('pt' | 'en' | 'es')[] = ['pt', 'en', 'es'];

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo e nome como link para home */}
        <Link to="/" className="header-brand">
          <FaCloud className="header-icon" />
          <span className="header-name">Cloudfly</span>
        </Link>

        <div className="header-actions">
          {/* Botão de alternar tema */}
          <button onClick={toggleTheme} className="header-theme-toggle">
            {theme === 'light' ? <FaMoon /> : <FaSun />}
          </button>

          {/* Seletor de idioma */}
          <select
            value={language}
            onChange={(e) => changeLanguage(e.target.value as 'pt' | 'en' | 'es')}
            className="header-language"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;
