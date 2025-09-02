const Testimonials = () => {
  return (
    <section className="testimonial-section">
      <h2 className="section-title">O que nossos clientes dizem</h2>
      <div className="testimonials-container">
        {/* Testemunho 1 */}
        <div className="testimonial">
          <p className="testimonial-text">
            "Migrei todos os meus arquivos para o CloudStorage e a experiência tem sido incrível. A velocidade de upload e a segurança são impressionantes!"
          </p>
          <div className="testimonial-author">
            <div className="author-avatar">A</div>
            <div>
              <strong>Ana Silva</strong>
              <div>Pequena Empresária</div>
            </div>
          </div>
        </div>

        {/* Testemunho 2 */}
        <div className="testimonial">
          <p className="testimonial-text">
            "O plano Plus atende perfeitamente às necessidades da minha família. Conseguimos compartilhar fotos e documentos com facilidade e segurança."
          </p>
          <div className="testimonial-author">
            <div className="author-avatar">M</div>
            <div>
              <strong>Marcos Oliveira</strong>
              <div>Arquiteto</div>
            </div>
          </div>
        </div>

        {/* Testemunho 3 */}
        <div className="testimonial">
          <p className="testimonial-text">
            "Como freelancer, preciso acessar meus arquivos de qualquer lugar. O CloudStorage me dá essa flexibilidade com total confiança na proteção dos meus dados."
          </p>
          <div className="testimonial-author">
            <div className="author-avatar">C</div>
            <div>
              <strong>Carla Mendes</strong>
              <div>Designer Freelancer</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
