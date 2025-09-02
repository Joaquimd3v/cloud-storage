const Hero = () => {
  return (
    <section className="hero-section">
      {/* Blobs decorativos */}
      <div className="hero-blob hero-blob-1"></div>
      <div className="hero-blob hero-blob-2"></div>

      {/* Conteúdo do Hero */}
      <div>
        <h1 className="hero-title">
          Encontre o plano <span className="text-emerald-600">perfeito</span> para você
        </h1>
        <p className="hero-subtitle">
          Armazenamento seguro em nuvem com criptografia de ponta a ponta. 
          Escolha o plano que melhor se adapta às suas necessidades.
        </p>
      </div>
    </section>
  );
};

export default Hero;
