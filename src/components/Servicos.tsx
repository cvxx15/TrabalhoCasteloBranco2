import React, { useState } from 'react';
import { Page, PracticeArea, FAQItem } from '../types';

interface ServicosProps {
  setCurrentPage: (page: Page) => void;
  practiceAreas: PracticeArea[];
}

export default function Servicos({ setCurrentPage, practiceAreas }: ServicosProps) {
  const [activeCategory, setActiveCategory] = useState<'Todos' | 'Empresarial' | 'Pessoa Física'>('Todos');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Categories map to filter practice areas elegantly
  const practiceAreaCategories: Record<string, 'Empresarial' | 'Pessoa Física' | 'Ambos'> = {
    '1': 'Pessoa Física', // Direito Civil
    '2': 'Pessoa Física', // Direito Trabalhista
    '3': 'Empresarial',   // Direito Tributário
    '4': 'Empresarial',   // Direito Administrativo
    '5': 'Ambos'          // Direito Imobiliário
  };

  const filteredAreas = practiceAreas.filter(area => {
    if (activeCategory === 'Todos') return true;
    const cat = practiceAreaCategories[area.id];
    if (cat === 'Ambos') return true;
    return cat === activeCategory;
  });

  const faqs: FAQItem[] = [
    {
      categoria: "Contratação",
      pergunta: "Como funciona a contratação do escritório para o ajuizamento de uma ação?",
      resposta: "O processo inicia-se com uma consulta preliminar (presencial ou por videoconferência) para analisar a viabilidade jurídica do seu caso. Após a avaliação de documentos, apresentamos uma proposta de honorários contendo as estratégias processuais recomendadas. Com a aprovação, celebramos o contrato de prestação de serviços jurídicos e a respectiva procuração (procuratio ad judicia) para que possamos representá-lo oficialmente em juízo."
    },
    {
      categoria: "Custas",
      pergunta: "Quais são as custas envolvidas em um processo judicial?",
      resposta: "As custas variam segundo o tipo de ação e o tribunal competente. Em regra, envolvem: taxa judiciária inicial (calculada sobre o valor da causa), taxas de citação/intimação postal, e custas de desarquivamento ou de preparo recursal. Há casos em que o cliente pode requerer o benefício da 'Justiça Gratuita' se comprovar incapacidade de arcar com os valores sem prejuízo de seu próprio sustento."
    },
    {
      categoria: "Duração",
      pergunta: "Quanto tempo demora, em média, para um processo transitar em julgado?",
      resposta: "A duração de um processo é influenciada por múltiplos fatores externos, como o volume de trabalho da Vara judicial em que a ação corre, a quantidade de recursos interpostos pela parte adversa e a complexidade de perícias. Processos de rito sumário costumam ser mais ágeis, enquanto ações fiscais complexas ou disputas trabalhistas com múltiplas testemunhas podem se estender por mais tempo. Nosso escritório adota medidas de urgência (liminares e tutelas) sempre que os direitos do cliente correm perigo imediato."
    },
    {
      categoria: "Acompanhamento",
      pergunta: "Como serei notificado das atualizações e andamentos do meu processo?",
      resposta: "Nosso escritório preza pela transparência total. Você pode acompanhar todas as atualizações diretamente por meio de nossa nova Área do Cliente, que oferece um relatório simples de decodificação jurídica de cada despacho do juiz. Além do portal digital, enviamos informativos por e-mail quando ocorrem movimentações cruciais, como sentenças, acórdãos ou agendamento de audiências de instrução e julgamento."
    }
  ];

  return (
    <div id="servicos-page-container">
      {/* Page Header Header */}
      <section className="bg-breadcrumbs text-white text-center py-5" id="services-header-banner">
        <div className="container">
          <span className="text-gold text-uppercase tracking-widest small fw-semibold">Soluções Customizadas</span>
          <h1 className="display-4 font-serif text-white mt-2 mb-3">Nossas Áreas de Atuação</h1>
          <p className="lead text-white-50 max-w-2xl mx-auto small">
            Atuação de excelência com foco estratégico em Direito Civil, Trabalhista, Tributário, Administrativo e Imobiliário.
          </p>
        </div>
      </section>

      {/* Services List with Filter Control */}
      <section className="py-5 bg-white" id="services-grid-section">
        <div className="container">
          
          {/* Category Filter Controls */}
          <div className="d-flex justify-content-center gap-2 mb-5 flex-wrap" id="services-filters-container">
            {(['Todos', 'Empresarial', 'Pessoa Física'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`btn btn-lg rounded-pill px-4 ${activeCategory === cat ? 'btn-gold' : 'btn-outline-gold'}`}
                style={{ fontSize: '0.95rem' }}
                id={`btn-services-filter-${cat}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Practice Areas Grid Detailed */}
          <div className="row g-5" id="services-detailed-list">
            {filteredAreas.map((area, idx) => (
              <div className="col-lg-6" key={area.id} id={`service-detail-col-${area.id}`}>
                <div className="card h-100 border-0 bg-light p-4 shadow-sm rounded-4 border-start border-4 border-gold">
                  <div className="card-body p-0">
                    <div className="d-flex align-items-center gap-3 mb-4">
                      <div className="bg-navy-dark text-gold rounded-circle d-flex align-items-center justify-content-center fs-3" style={{ width: '60px', height: '60px' }}>
                        <i className={`bi ${area.icon}`}></i>
                      </div>
                      <div>
                        <span className="badge bg-navy-medium text-gold uppercase tracking-wider small" style={{ fontSize: '0.7rem' }}>
                          {practiceAreaCategories[area.id] || 'Geral'}
                        </span>
                        <h3 className="h4 font-serif text-navy m-0 mt-1">{area.titulo}</h3>
                      </div>
                    </div>

                    <p className="text-muted small lh-relaxed mb-4">
                      {area.descricaoCompleta}
                    </p>

                    <h5 className="h6 text-uppercase text-navy tracking-wider fw-bold mb-3 small">
                      <i className="bi bi-shield-check text-gold me-2"></i>Principais Demandas Atendidas:
                    </h5>
                    <ul className="list-unstyled row g-2 small mb-4 text-muted">
                      {area.topicos.map((top, tIdx) => (
                        <div className="col-sm-6" key={tIdx}>
                          <li className="d-flex align-items-start gap-2">
                            <i className="bi bi-check-lg text-gold mt-1"></i>
                            <span>{top}</span>
                          </li>
                        </div>
                      ))}
                    </ul>

                    <div className="border-top pt-3 d-flex justify-content-between align-items-center">
                      <span className="text-navy small">Deseja consultoria especializada?</span>
                      <button 
                        onClick={() => setCurrentPage('contato')}
                        className="btn btn-sm btn-gold d-flex align-items-center gap-2"
                        id={`btn-contact-services-${area.id}`}
                      >
                        Fale Conosco <i className="bi bi-arrow-right-short fs-5"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Accordion FAQs Section */}
      <section className="py-5 bg-light border-top border-bottom border-light" id="faq-section">
        <div className="container py-3">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <span className="text-gold text-uppercase tracking-widest small fw-semibold">Esclareça suas dúvidas</span>
            <h2 className="display-5 font-serif mt-2 mb-3">Dúvidas Frequentes (FAQ)</h2>
            <p className="text-muted">
              Preparamos respostas claras para as dúvidas jurídicas mais comuns dos nossos clientes.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-8" id="faq-accordion-col">
              
              {/* Bootstrap Accordion Simulation in React */}
              <div className="accordion shadow-sm rounded-4 overflow-hidden" id="faqAccordion">
                {faqs.map((faq, idx) => (
                  <div className="accordion-item border-bottom" key={idx} id={`faq-item-${idx}`}>
                    <h2 className="accordion-header" id={`heading-${idx}`}>
                      <button 
                        className={`accordion-button font-serif fw-semibold fs-6 text-navy ${openFaqIndex === idx ? '' : 'collapsed'}`} 
                        type="button"
                        onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                        aria-expanded={openFaqIndex === idx ? "true" : "false"}
                        aria-controls={`collapse-${idx}`}
                        id={`faq-btn-${idx}`}
                      >
                        <span className="badge bg-gold-light text-gold me-2 text-uppercase font-monospace" style={{ fontSize: '0.65rem' }}>{faq.categoria}</span>
                        {faq.pergunta}
                      </button>
                    </h2>
                    <div 
                      id={`collapse-${idx}`} 
                      className={`accordion-collapse collapse ${openFaqIndex === idx ? 'show' : ''}`}
                      aria-labelledby={`heading-${idx}`}
                      data-bs-parent="#faqAccordion"
                    >
                      <div className="accordion-body bg-white text-muted small lh-relaxed p-4">
                        {faq.resposta}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* CTA Bottom Section */}
      <section className="py-5 bg-navy-dark text-white text-center" id="services-bottom-cta">
        <div className="container py-3">
          <h2 className="font-serif text-white mb-3 display-6">Agende uma Consulta Estratégica</h2>
          <p className="text-white-50 max-w-lg mx-auto mb-4 small">
            Nossos especialistas estão prontos para analisar seu caso com discrição, precisão legal e profundo rigor analítico.
          </p>
          <button 
            onClick={() => setCurrentPage('contato')} 
            className="btn btn-gold btn-lg px-5 py-3 text-uppercase"
            id="services-cta-contact-btn"
          >
            Fale com um Especialista Now <i className="bi bi-chat-text ms-2"></i>
          </button>
        </div>
      </section>
    </div>
  );
}
