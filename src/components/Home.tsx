import React, { useState, useEffect } from 'react';
import { Page, PracticeArea } from '../types';

interface HomeProps {
  setCurrentPage: (page: Page) => void;
  practiceAreas: PracticeArea[];
}

export default function Home({ setCurrentPage, practiceAreas }: HomeProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      title: "Soluções Jurídicas de Excelência",
      subtitle: "Castelo Branco Sociedade Individual de Advocacia",
      text: "Defesa combativa de seus direitos com rigor técnico, atendimento altamente personalizado e inteligência estratégica adaptada à complexidade de cada demanda.",
      bg: "linear-gradient(rgba(11, 21, 40, 0.85), rgba(11, 21, 40, 0.85)), url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=1600')",
      ctaText: "Agendar Consulta",
      ctaPage: "contato" as Page
    },
    {
      title: "Ética, Tradição e Modernidade Digital",
      subtitle: "Alinhados com a Advocacia do Futuro",
      text: "Nosso redesign completo reflete a solidez técnica de nossa história com a agilidade do portal digital. Acompanhe o andamento processual com total transparência.",
      bg: "linear-gradient(rgba(11, 21, 40, 0.85), rgba(11, 21, 40, 0.85)), url('https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=1600')",
      ctaText: "Acessar Área do Cliente",
      ctaPage: "login" as Page
    },
    {
      title: "Planejamento Estratégico Tributário e Civil",
      subtitle: "Prevenção e Resolução de Conflitos",
      text: "Atuação dedicada na mitigação de riscos fiscais e assessoria contratual de alto nível. Maximize resultados corporativos e garanta segurança patrimonial.",
      bg: "linear-gradient(rgba(11, 21, 40, 0.85), rgba(11, 21, 40, 0.85)), url('https://images.unsplash.com/photo-1505664194779-8bebcb95c557?auto=format&fit=crop&q=80&w=1600')",
      ctaText: "Ver Áreas de Atuação",
      ctaPage: "servicos" as Page
    }
  ];

  // Auto-cycle slider
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <div id="home-page-container" className="geometric-bg">
      {/* 1. Hero Carousel Section */}
      <section className="position-relative overflow-hidden text-white py-5 py-md-5 d-flex align-items-center" style={{ minHeight: '600px' }} id="hero-carousel-section">
        {/* Decorative Geometric Balance Circles */}
        <div className="geometric-circle" style={{ width: '380px', height: '380px', top: '-80px', right: '-100px', zIndex: 2 }} />
        <div className="geometric-circle" style={{ width: '480px', height: '480px', bottom: '-180px', left: '-180px', zIndex: 2 }} />

        {/* Dynamic Backgrounds with elegant transition */}
        {slides.map((slide, idx) => (
          <div 
            key={idx}
            className="position-absolute top-0 start-0 w-100 h-100"
            style={{
              background: slide.bg,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              opacity: activeSlide === idx ? 1 : 0,
              transition: 'opacity 1s ease-in-out',
              zIndex: activeSlide === idx ? 1 : 0
            }}
            id={`carousel-bg-slide-${idx}`}
          />
        ))}

        {/* Content Overlays */}
        <div className="container position-relative py-5" style={{ zIndex: 10 }}>
          <div className="row">
            <div className="col-lg-8 col-xl-7" id="carousel-text-content-col">
              <div className="bg-navy-dark/90 p-4 p-md-5 border-start border-4 border-gold rounded-end shadow-lg backdrop-blur" style={{ backgroundColor: 'rgba(11, 21, 40, 0.88)', backdropFilter: 'blur(8px)' }}>
                <span className="text-gold uppercase tracking-wider small fw-semibold d-block mb-2 text-uppercase">
                  {slides[activeSlide].subtitle}
                </span>
                <h1 className="display-4 font-serif text-white mb-3 fw-bold lh-sm">
                  {slides[activeSlide].title}
                </h1>
                <p className="lead text-white-50 mb-4 fs-6 lh-relaxed">
                  {slides[activeSlide].text}
                </p>
                <div className="d-flex flex-wrap gap-3">
                  <button 
                    onClick={() => setCurrentPage(slides[activeSlide].ctaPage)}
                    className="btn btn-gold btn-lg px-4 py-3 text-uppercase"
                    id="carousel-cta-primary"
                  >
                    {slides[activeSlide].ctaText}
                  </button>
                  <button 
                    onClick={() => setCurrentPage('servicos')}
                    className="btn btn-outline-light btn-lg px-4 py-3 text-uppercase"
                    id="carousel-cta-secondary"
                  >
                    Nossos Serviços
                  </button>
                </div>
              </div>

              {/* Slider Dots */}
              <div className="d-flex gap-2 mt-4 ms-3" id="carousel-indicators-dots">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveSlide(idx)}
                    className="border-0 rounded-circle"
                    style={{
                      width: activeSlide === idx ? '30px' : '10px',
                      height: '10px',
                      backgroundColor: activeSlide === idx ? '#c1770a' : 'rgba(255, 255, 255, 0.4)',
                      transition: 'all 0.3s ease'
                    }}
                    aria-label={`Ir para slide ${idx + 1}`}
                    id={`dot-indicator-${idx}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Before & After Brand Redesign Intro Section */}
      <section className="py-5 bg-white" id="before-after-redesign-section">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6" id="redesign-text-col">
              <span className="text-gold text-uppercase tracking-widest small fw-semibold">Design & Identidade</span>
              <h2 className="display-5 font-serif mt-2 mb-4">A Evolução de Nossa Marca</h2>
              <p className="text-muted lh-lg">
                Seja bem-vindo à nova fase do escritório <strong>Castelo Branco Sociedade Individual de Advocacia</strong>. O antigo portal possuía uma estética obsoleta com fundo marrom denso, tabelas sem espaçamento e menus de largura fixa de 950px sem responsividade.
              </p>
              <p className="text-muted lh-lg mb-4">
                Nosso redesign completo substitui o antigo padrão pesado por uma paleta <strong>Premium Navy Blue e Bronze Gold</strong>. Criamos um ecossistema digital 100% responsivo para computadores, tablets e smartphones, com tipografia legível e contraste impecável que refletem a seriedade e o refinamento da nossa atuação jurídica.
              </p>
              
              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="d-flex align-items-center gap-3 p-3 bg-light rounded border-start border-3 border-navy">
                    <i className="bi bi-phone text-gold fs-3"></i>
                    <div>
                      <h6 className="m-0 text-navy fw-semibold">100% Responsivo</h6>
                      <small className="text-muted">Acesso perfeito de qualquer tela</small>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="d-flex align-items-center gap-3 p-3 bg-light rounded border-start border-3 border-gold">
                    <i className="bi bi-clock-history text-gold fs-3"></i>
                    <div>
                      <h6 className="m-0 text-navy fw-semibold">Área do Cliente</h6>
                      <small className="text-muted">Acompanhamento em tempo real</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6" id="redesign-comparison-col">
              <div className="card shadow border-0 overflow-hidden" id="before-after-comparison-card">
                <div className="bg-navy-dark text-white p-3 text-center">
                  <h5 className="m-0 font-serif text-gold">Comparativo de Redesign</h5>
                </div>
                <div className="p-4 bg-light">
                  <div className="mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-danger text-uppercase px-2 py-1">Estética Antiga (Obsoleta)</span>
                      <span className="text-muted small">Largura Fixa 950px</span>
                    </div>
                    <div className="p-3 border border-danger border-dashed bg-white text-muted rounded opacity-75 small">
                      <div className="d-flex gap-2 align-items-center text-dark fw-bold mb-1" style={{ color: '#846B47' }}>
                        <i className="bi bi-x-circle-fill text-danger"></i> Fundo Marrom Escuro & Dourado Antigo
                      </div>
                      Menus datados, tabelas coladas sem margem, sem versão mobile e sem contraste para leitura de decisões processuais.
                    </div>
                  </div>

                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <span className="badge bg-success text-uppercase px-2 py-1">Nova Identidade (Premium)</span>
                      <span className="text-navy fw-bold small">Bootstrap 5 Fluid Grid</span>
                    </div>
                    <div className="p-3 border border-success border-solid bg-white text-muted rounded shadow-sm small">
                      <div className="d-flex gap-2 align-items-center text-navy fw-bold mb-1">
                        <i className="bi bi-check-circle-fill text-success"></i> Paleta Navy Blue, Gray & Bronze Gold
                      </div>
                      Interface moderna, tipografia refinada ('Playfair Display' & 'Inter'), cards flutuantes, tabelas responsivas e login seguro de clientes.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Areas of Practice Section */}
      <section className="py-5 bg-light" id="practice-areas-section">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-5">
            <span className="text-gold text-uppercase tracking-widest small fw-semibold">Nossa Especialidade</span>
            <h2 className="display-5 font-serif mt-2 mb-3">Especialidades Jurídicas</h2>
            <p className="text-muted">
              Oferecemos serviços de assessoria, consultoria preventiva e contencioso judicial com foco em entregar resultados sólidos.
            </p>
          </div>

          <div className="row g-4" id="practice-cards-grid">
            {practiceAreas.map((area) => (
              <div className="col-lg-4 col-md-6" key={area.id} id={`practice-col-${area.id}`}>
                <div className="card h-100 law-card p-4">
                  <div className="card-body p-0 d-flex flex-column h-100">
                    <div className="card-icon-wrapper" id={`icon-wrapper-${area.id}`}>
                      <i className={`bi ${area.icon} fs-3`}></i>
                    </div>
                    <h3 className="h4 font-serif text-navy mb-3">{area.titulo}</h3>
                    <p className="text-muted small lh-relaxed flex-grow-1">
                      {area.resumo}
                    </p>
                    <button 
                      onClick={() => setCurrentPage('servicos')}
                      className="btn btn-outline-gold btn-sm w-100 mt-4 d-flex align-items-center justify-content-center gap-2"
                      id={`btn-view-more-${area.id}`}
                    >
                      Saber Mais <i className="bi bi-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <button 
              onClick={() => setCurrentPage('servicos')} 
              className="btn btn-gold btn-lg px-5 py-3"
              id="view-all-services-btn"
            >
              Ver Todas as Especialidades
            </button>
          </div>
        </div>
      </section>

      {/* 4. Why Castelo Branco? (Corporate Values) */}
      <section className="py-5 bg-navy-dark text-white" id="corporate-values-section">
        <div className="container py-4">
          <div className="row g-5 align-items-center">
            <div className="col-lg-5" id="values-intro-col">
              <span className="text-gold text-uppercase tracking-widest small fw-semibold">Valores Corporativos</span>
              <h2 className="display-5 font-serif mt-2 mb-4 text-white">Por Que Escolher Nosso Escritório?</h2>
              <p className="text-white-50 lh-lg mb-4">
                Pautamos nossa conduta na transparência e na busca obstinada pela melhor solução jurídica. Acreditamos que a relação cliente-advogado deve ser construída sob absoluta confiança mútua e excelência na prestação do serviço.
              </p>
              <div className="p-3 border border-secondary rounded bg-navy-medium d-flex align-items-center gap-3">
                <i className="bi bi-mortarboard text-gold fs-2"></i>
                <div>
                  <h6 className="m-0 text-white fw-semibold">Titularidade Individual</h6>
                  <p className="m-0 text-white-50 small">Compromisso direto e pessoal do advogado responsável por cada processo.</p>
                </div>
              </div>
            </div>

            <div className="col-lg-7" id="values-list-col">
              <div className="row g-4">
                {/* Value 1 */}
                <div className="col-sm-6">
                  <div className="p-4 bg-navy-medium rounded h-100 border border-secondary/20">
                    <div className="text-gold mb-3"><i className="bi bi-shield-check fs-2"></i></div>
                    <h4 className="h5 text-white font-serif mb-2">Rigor e Ética</h4>
                    <p className="text-white-50 small m-0">Atuação irredutível dentro dos preceitos éticos e da legalidade, garantindo segurança jurídica absoluta.</p>
                  </div>
                </div>
                {/* Value 2 */}
                <div className="col-sm-6">
                  <div className="p-4 bg-navy-medium rounded h-100 border border-secondary/20">
                    <div className="text-gold mb-3"><i className="bi bi-chat-square-text fs-2"></i></div>
                    <h4 className="h5 text-white font-serif mb-2">Transparência Ativa</h4>
                    <p className="text-white-50 small m-0">Atualização proativa com relatórios periódicos e portal digital disponível 24h para acompanhamento.</p>
                  </div>
                </div>
                {/* Value 3 */}
                <div className="col-sm-6">
                  <div className="p-4 bg-navy-medium rounded h-100 border border-secondary/20">
                    <div className="text-gold mb-3"><i className="bi bi-lightbulb fs-2"></i></div>
                    <h4 className="h5 text-white font-serif mb-2">Inovação Jurídica</h4>
                    <p className="text-white-50 small m-0">Utilização de inteligência jurídica moderna e jurimetria para prever tendências de decisões judiciais.</p>
                  </div>
                </div>
                {/* Value 4 */}
                <div className="col-sm-6">
                  <div className="p-4 bg-navy-medium rounded h-100 border border-secondary/20">
                    <div className="text-gold mb-3"><i className="bi bi-award fs-2"></i></div>
                    <h4 className="h5 text-white font-serif mb-2">Soluções Personalizadas</h4>
                    <p className="text-white-50 small m-0">Cada demanda é única. Modelamos teses defensivas específicas em vez de usar petições padronizadas.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Quick Digital Portal Call to Action */}
      <section className="py-5 bg-gold-light" id="digital-portal-cta-section">
        <div className="container py-3">
          <div className="row align-items-center justify-content-between g-4">
            <div className="col-lg-8" id="portal-cta-text-col">
              <h3 className="font-serif text-navy mb-2 fs-2">Praticidade e Agilidade na Palma da Mão</h3>
              <p className="text-muted m-0">
                Acesse nossa nova <strong>Área do Cliente</strong>. Faça login para conferir seus processos ativos, mensagens diretas com o advogado, audiências agendadas e anexar documentos sem burocracia.
              </p>
            </div>
            <div className="col-lg-3 text-lg-end" id="portal-cta-btn-col">
              <button 
                onClick={() => setCurrentPage('login')}
                className="btn btn-gold btn-lg w-100 py-3"
                id="portal-cta-action-btn"
              >
                Acessar Portal <i className="bi bi-box-arrow-in-right ms-2"></i>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
