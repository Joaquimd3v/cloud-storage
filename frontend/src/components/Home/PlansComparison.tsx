import React from "react";
import { FaCloud, FaDropbox, FaGoogle, FaServer } from "react-icons/fa";
import { useTranslation } from "../../hooks/useTranslations";
import { translations } from "../../translations"; // Import necessário para tipagem

const PlansComparison: React.FC = () => {
  const { t } = useTranslation();

  const plans = [
    { name: "Cloudfly", icon: <FaCloud />, price: "R$29/mês", storage: "50 GB", users: "10", costPerGB: "R$0,58" },
    { name: "MEGA", icon: <FaServer />, price: "€9,99/mês", storage: "200 GB", users: "1", costPerGB: "€0,05" },
    { name: "Dropbox", icon: <FaDropbox />, price: "US$11,99/mês", storage: "2000 GB", users: "1", costPerGB: "US$0,0059" },
    { name: "Google One", icon: <FaGoogle />, price: "R$34,99/mês", storage: "200 GB", users: "5", costPerGB: "R$0,17" },
  ];

  // Tipagem correta de labelKey
  const rows: { labelKey: keyof typeof translations['pt']; key: string }[] = [
    { labelKey: "pricePerMonth", key: "price" },
    { labelKey: "storage", key: "storage" },
    { labelKey: "includedUsers", key: "users" },
    { labelKey: "costPerGB", key: "costPerGB" },
  ];

  return (
    <section className="comparison-section" id="comparativo-planos">
      <h2 className="section-main-title">
        {t("plansComparisonTitle") || "Comparativo de"}{" "}
        <span className="text-emerald-600">{t("plansComparisonHighlight") || "Planos"}</span>
      </h2>
      <p className="section-description">
        {t("plansComparisonSubtitle") || "Compare os custos de armazenamento e benefícios entre a Cloudfly e outros serviços."}
      </p>

      <div className="comparison-table-wrapper">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>{t("service") || "Serviço"}</th>
              {plans.map((p) => (
                <th key={p.name}>
                  <div className="plan-header">
                    {p.icon} <span>{p.name}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.key}>
                <td className="feature-label">{t(row.labelKey) || row.labelKey}</td>
                {plans.map((p) => (
                  <td key={p.name + row.key}>{p[row.key as keyof typeof p]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default PlansComparison;
