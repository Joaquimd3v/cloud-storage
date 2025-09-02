const ComparisonTable = () => {
  return (
    <section>
      <h2 className="section-title">Comparação completa de recursos</h2>
      <table className="comparison-table">
        <thead>
          <tr>
            <th>Recursos</th>
            <th>Grátis</th>
            <th>Plus</th>
            <th>Profissional</th>
          </tr>
        </thead>
        <tbody>
          <tr className="feature-category">
            <td colSpan={4}>Armazenamento</td>
          </tr>
          <tr>
            <td>Espaço de armazenamento</td>
            <td>5 GB</td>
            <td>200 GB</td>
            <td>1 TB</td>
          </tr>
          <tr>
            <td>Tamanho máximo por arquivo</td>
            <td>500 MB</td>
            <td>2 GB</td>
            <td>Ilimitado</td>
          </tr>

          <tr className="feature-category">
            <td colSpan={4}>Segurança</td>
          </tr>
          <tr>
            <td>Criptografia</td>
            <td>Básica</td>
            <td>Avançada</td>
            <td>Ponta a ponta</td>
          </tr>
          <tr>
            <td>Autenticação de dois fatores</td>
            <td><i className="fas fa-check"></i></td>
            <td><i className="fas fa-check"></i></td>
            <td><i className="fas fa-check"></i></td>
          </tr>
          <tr>
            <td>Histórico de versões</td>
            <td>30 dias</td>
            <td>1 ano</td>
            <td>Ilimitado</td>
          </tr>

          <tr className="feature-category">
            <td colSpan={4}>Colaboração</td>
          </tr>
          <tr>
            <td>Compartilhamento de arquivos</td>
            <td><i className="fas fa-check"></i></td>
            <td><i className="fas fa-check"></i></td>
            <td><i className="fas fa-check"></i></td>
          </tr>
          <tr>
            <td>Usuários incluídos</td>
            <td>1</td>
            <td>3</td>
            <td>10</td>
          </tr>
          <tr>
            <td>Pastas compartilhadas</td>
            <td>-</td>
            <td><i className="fas fa-check"></i></td>
            <td><i className="fas fa-check"></i></td>
          </tr>

          <tr className="feature-category">
            <td colSpan={4}>Suporte</td>
          </tr>
          <tr>
            <td>Suporte por email</td>
            <td><i className="fas fa-check"></i></td>
            <td><i className="fas fa-check"></i></td>
            <td><i className="fas fa-check"></i></td>
          </tr>
          <tr>
            <td>Suporte prioritário</td>
            <td>-</td>
            <td><i className="fas fa-check"></i></td>
            <td><i className="fas fa-check"></i></td>
          </tr>
          <tr>
            <td>Suporte 24/7</td>
            <td>-</td>
            <td>-</td>
            <td><i className="fas fa-check"></i></td>
          </tr>
        </tbody>
      </table>
    </section>
  );
};

export default ComparisonTable;
