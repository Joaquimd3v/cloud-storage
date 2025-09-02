import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { useTranslation } from '../../hooks/useTranslations';
import '../../styles/Home/index.css';

const Contact: React.FC = () => {
  const { t } = useTranslation();

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">
        {/* Título */}
        <div className="contact-header">
          <h2 className="section-main-title">
            {t('contactTitle') || 'Entre em'}{' '}
            <span className="text-emerald-600">{t('contactHighlight') || 'Contato'}</span>
          </h2>
          <p className="section-description">
            {t('contactSubtitle') ||
              'Estamos prontos para ajudar sua empresa a crescer. Fale conosco por telefone, email ou formulário.'}
          </p>
        </div>

        <div className="contact-grid">
          {/* Informações de contato */}
          <div className="contact-info">
            <div className="contact-card">
              <FaPhoneAlt className="contact-icon" />
              <div>
                <h4>{t('contactPhoneTitle') || 'Telefone'}</h4>
                <p>{t('contactPhoneValue') || '+55 (11) 1234-5678'}</p>
              </div>
            </div>
            <div className="contact-card">
              <FaEnvelope className="contact-icon" />
              <div>
                <h4>{t('contactEmailTitle') || 'Email'}</h4>
                <p>{t('contactEmailValue') || 'contato@projetocloud.com'}</p>
              </div>
            </div>
            <div className="contact-card">
              <FaMapMarkerAlt className="contact-icon" />
              <div>
                <h4>{t('contactAddressTitle') || 'Endereço'}</h4>
                <p>{t('contactAddressValue') || 'Av. Paulista, 1000 - São Paulo, SP'}</p>
              </div>
            </div>
          </div>

          {/* Formulário */}
          <form className="contact-form">
            <div className="form-group">
              <input type="text" placeholder={t('contactFormName') || 'Seu Nome'} required />
            </div>
            <div className="form-group">
              <input type="email" placeholder={t('contactFormEmail') || 'Seu Email'} required />
            </div>
            <div className="form-group">
              <textarea
                placeholder={t('contactFormMessage') || 'Sua Mensagem'}
                rows={5}
                required
              ></textarea>
            </div>
            <button type="submit" className="contact-submit">
              {t('contactFormSubmit') || 'Enviar Mensagem'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
