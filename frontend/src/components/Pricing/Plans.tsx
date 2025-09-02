const Plans = () => {
  return (
    <section className="container">
      <div className="plans-toggle">
        <div className="toggle-container">
          <div className="toggle-option monthly active" id="monthly-toggle">Mensal</div>
          <div className="toggle-option yearly" id="yearly-toggle">Anual</div>
          <div className="toggle-slider"></div>
        </div>
      </div>

      <div className="plans-container">
        {/* Plano Grátis */}
        <div className="plan-card">
          <div className="plan-name">Grátis</div>
          <p className="plan-description">Para quem está começando com armazenamento em nuvem</p>
          <div className="plan-price">
            <div className="price-amount">R$ 0</div>
            <div className="price-interval">para sempre</div>
          </div>
          <div className="plan-features">
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>5 GB de armazenamento</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>Upload de arquivos até 500 MB</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>Criptografia básica</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>Acesso a apps móveis</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>Suporte por e-mail</span></div>
          </div>
          <button className="plan-button">Começar agora</button>
        </div>

        {/* Plano Plus */}
        <div className="plan-card">
          <div className="popular-badge">Popular</div>
          <div className="plan-name">Plus</div>
          <p className="plan-description">Ideal para usuários pessoais e famílias</p>
          <div className="plan-price">
            <div className="price-amount monthly-price">R$ 19<span>,90</span></div>
            <div className="price-amount yearly-price hidden">R$ 15<span>,90</span></div>
            <div className="price-interval monthly-price">por mês</div>
            <div className="price-interval yearly-price hidden">por mês (cobrado anualmente)</div>
            <div className="savings-badge yearly-price hidden">Economize 20%</div>
          </div>
          <div className="plan-features">
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>200 GB de armazenamento</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>Upload de arquivos até 2 GB</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>Criptografia avançada</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>3 usuários incluídos</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>Suporte prioritário</span></div>
          </div>
          <button className="plan-button">Experimente grátis</button>
        </div>

        {/* Plano Profissional */}
        <div className="plan-card">
          <div className="plan-name">Profissional</div>
          <p className="plan-description">Para profissionais e pequenas empresas</p>
          <div className="plan-price">
            <div className="price-amount monthly-price">R$ 39<span>,90</span></div>
            <div className="price-amount yearly-price hidden">R$ 31<span>,90</span></div>
            <div className="price-interval monthly-price">por mês</div>
            <div className="price-interval yearly-price hidden">por mês (cobrado anualmente)</div>
            <div className="savings-badge yearly-price hidden">Economize 20%</div>
          </div>
          <div className="plan-features">
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>1 TB de armazenamento</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>Upload de arquivos ilimitado</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>Criptografia de ponta a ponta</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>10 usuários incluídos</span></div>
            <div className="feature-item"><span className="feature-icon"><i className="fas fa-check"></i></span><span>Suporte premium 24/7</span></div>
          </div>
          <button className="plan-button">Experimente grátis</button>
        </div>
      </div>
    </section>
  );
};

export default Plans;
