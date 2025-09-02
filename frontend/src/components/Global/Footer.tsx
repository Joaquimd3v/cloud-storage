import React from 'react';
import { FaFacebookF, FaTwitter, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { useTranslation } from '../../hooks/useTranslations';
import '../../styles/Home/index.css';

const Footer: React.FC = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer-complex">
      <div className="footer-top">
        {/* Logo e descrição */}
        <div className="footer-logo-section">
          <h2>
            Projeto<span className="text-emerald-500">Cloud</span>
          </h2>
          <p>{t('footerDescription') || 'Gestão em nuvem moderna, segura e rápida para todos os tipos de negócios.'}</p>
        </div>

        {/* Links */}
        <div className="footer-links-section">
          <div className="footer-link-group">
            <h4>{t('footerResources') || 'Recursos'}</h4>
            <ul>
              <li><a href="#features">{t('footerFeatures') || 'Features'}</a></li>
              <li><a href="#pricing">{t('footerPlans') || 'Planos'}</a></li>
              <li><a href="#downloads">{t('footerDownloads') || 'Downloads'}</a></li>
              <li><a href="#faqs">{t('footerFaqs') || 'FAQs'}</a></li>
            </ul>
          </div>
          <div className="footer-link-group">
            <h4>{t('footerCompany') || 'Empresa'}</h4>
            <ul>
              <li><a href="#about">{t('footerAboutUs') || 'Sobre Nós'}</a></li>
              <li><a href="#blog">{t('footerBlog') || 'Blog'}</a></li>
              <li><a href="#careers">{t('footerCareers') || 'Carreiras'}</a></li>
              <li><a href="#contact">{t('footerContact') || 'Contato'}</a></li>
            </ul>
          </div>
          <div className="footer-link-group">
            <h4>{t('footerSupport') || 'Suporte'}</h4>
            <ul>
              <li><a href="#help">{t('footerHelp') || 'Ajuda'}</a></li>
              <li><a href="#docs">{t('footerDocs') || 'Documentação'}</a></li>
              <li><a href="#community">{t('footerCommunity') || 'Comunidade'}</a></li>
              <li><a href="#status">{t('footerStatus') || 'Status'}</a></li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="footer-newsletter">
          <h4>{t('footerNewsletter') || 'Newsletter'}</h4>
          <p>{t('footerNewsletterDesc') || 'Receba atualizações sobre novos recursos e ofertas especiais.'}</p>
          <form className="newsletter-form">
            <input type="email" placeholder={t('footerNewsletterPlaceholder') || 'Seu email'} />
            <button type="submit">{t('footerNewsletterButton') || 'Inscrever'}</button>
          </form>
        </div>
      </div>

      {/* Redes sociais */}
      <div className="footer-socials">
        <a href="#"><FaFacebookF /></a>
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaLinkedinIn /></a>
        <a href="#"><FaGithub /></a>
      </div>

      <div className="footer-bottom">
        <p>{t('footerCopyright') || `© ${new Date().getFullYear()} ProjetoCloud. Todos os direitos reservados.`}</p>
      </div>
    </footer>
  );
};

export default Footer;
