import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Login from './components/Login';
import Painel from './components/Painel';
import Servicos from './components/Servicos';
import Contato from './components/Contato';
import { Page, LegalProcess, PracticeArea } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);

  // Initial Mock Database for Legal Processes (Acompanhamento do Cliente)
  const [processes, setProcesses] = useState<LegalProcess[]>([
    {
      id: '1',
      numero: '5003241-89.2025.8.26.0100',
      titulo: 'Mandado de Segurança p/ Isenção de ICMS',
      cliente: 'Carlos Castelo',
      tribunal: 'TJSP - 2ª Vara de Fazenda Pública de SP',
      classe: 'Mandado de Segurança Cível',
      situacao: 'Ativo',
      ultimaMovimentacao: 'Decisão Judicial Liminar Deferida',
      dataAtualizacao: '12/07/2026',
      advogadoResponsavel: 'Dr. Roberto Castelo Branco'
    },
    {
      id: '2',
      numero: '0012450-12.2024.5.02.0002',
      titulo: 'Reclamação Trabalhista (Diferenças Salariais)',
      cliente: 'Carlos Castelo',
      tribunal: 'TRT-2 - 2ª Vara do Trabalho de São Paulo',
      classe: 'Ação Trabalhista - Rito Ordinário',
      situacao: 'Em Julgamento',
      ultimaMovimentacao: 'Audiência de Instrução e Julgamento Designada',
      dataAtualizacao: '14/07/2026',
      advogadoResponsavel: 'Dra. Mariana L. Castelo Branco'
    },
    {
      id: '3',
      numero: '1024351-77.2026.8.26.0002',
      titulo: 'Ação Ordinária de Rescisão Contratual',
      cliente: 'Carlos Castelo',
      tribunal: 'TJSP - 1ª Vara Cível do Foro de Santo Amaro',
      classe: 'Procedimento Comum Cível',
      situacao: 'Ativo',
      ultimaMovimentacao: 'Petição de Réplica Protocolada pela Banca',
      dataAtualizacao: '10/07/2026',
      advogadoResponsavel: 'Dr. Roberto Castelo Branco'
    },
    {
      id: '4',
      numero: '5043122-44.2025.4.03.6100',
      titulo: 'Anulação de Auto de Infração Federal',
      cliente: 'Carlos Castelo',
      tribunal: 'TRF-3 - 6ª Vara Cível da Seção Judiciária de SP',
      classe: 'Ação Anulatória de Débito Fiscal',
      situacao: 'Concluído',
      ultimaMovimentacao: 'Sentença de Total Procedência Transitada em Julgado',
      dataAtualizacao: '20/06/2026',
      advogadoResponsavel: 'Dr. Roberto Castelo Branco'
    }
  ]);

  // Specialized Practice Areas Database
  const practiceAreas: PracticeArea[] = [
    {
      id: '1',
      titulo: "Direito Civil & Contratos",
      icon: "bi-file-earmark-ruled",
      resumo: "Assessoria consultiva em negócios jurídicos e contencioso civil para proteção patrimonial, indenizações de danos e elaboração de contratos de alta complexidade.",
      descricaoCompleta: "Oferecemos assessoria jurídica integral para a celebração de negócios, redação e análise minuciosa de contratos civis e comerciais. Atuamos fortemente na proteção de interesses patrimoniais, disputas relativas à responsabilidade civil, indenizações por danos materiais e morais, e demandas de direito de família e sucessões com extrema discrição e habilidade negocial.",
      topicos: [
        "Elaboração de Contratos Complexos",
        "Responsabilidade Civil & Danos",
        "Planejamento Sucessório & Heranças",
        "Ações de Cobrança e Execução",
        "Direito do Consumidor Corporativo"
      ]
    },
    {
      id: '2',
      titulo: "Direito do Trabalho",
      icon: "bi-people",
      resumo: "Defesa combativa e consultoria em dissídios trabalhistas individuais ou coletivos, auditoria preventiva de passivo e adequação a normas coletivas.",
      descricaoCompleta: "Prestamos assessoria contenciosa e preventiva em direito trabalhista. Atuamos na modelagem de contratos de trabalho, prevenção de contingências, defesas estratégicas de altos executivos e empresas em reclamações perante a Justiça do Trabalho, e adequações à LGPD aplicadas às relações corporativas laborais.",
      topicos: [
        "Prevenção e Auditoria de Riscos",
        "Defesa em Reclamações Trabalhistas",
        "Contratos de Altos Executivos",
        "Negociações Coletivas e Sindicais",
        "Cálculos e Liquidações Judiciais"
      ]
    },
    {
      id: '3',
      titulo: "Direito Tributário",
      icon: "bi-percent",
      resumo: "Planejamento tributário de alto nível, compensação administrativa de créditos, assessoria em autuações e defesas em execuções fiscais federais e estaduais.",
      descricaoCompleta: "Atuamos na mitigação de impactos fiscais indevidos decorrentes de abusos fazendários. Desenvolvemos planejamentos tributários sofisticados de elisão fiscal para reestruturar cadeias de negócios. Nossa banca conta com ampla experiência no ajuizamento de Mandados de Segurança e defesas técnicas contra Execuções Fiscais e Autos de Infração.",
      topicos: [
        "Planejamento Tributário Estratégico",
        "Recuperação Administrativa de Impostos",
        "Execução Fiscal & Exceção de Pré-Executividade",
        "Impugnação de ISS, ICMS e IRPJ",
        "Ações Anulatórias de Débito Fiscal"
      ]
    },
    {
      id: '4',
      titulo: "Direito Administrativo",
      icon: "bi-bank",
      resumo: "Representação em licitações públicas, defesas junto a Tribunais de Contas, assessoria em contratos de concessão e processos administrativos disciplinares.",
      descricaoCompleta: "Assessoria especializada em direito público e licitações. Apoiamos consórcios e empresas na impugnação de editais abusivos, recursos administrativos e medidas judiciais de urgência. Atuamos também na defesa de agentes públicos e privados perante Tribunais de Contas da União e do Estado (TCU/TCE).",
      topicos: [
        "Impugnação de Editais & Recursos",
        "Representações no TCU e TCE",
        "Contratos de Parceria Público-Privada (PPP)",
        "Defesa em Sindicâncias e PAD",
        "Desapropriações & Intervenção Estatal"
      ]
    },
    {
      id: '5',
      titulo: "Direito Imobiliário",
      icon: "bi-house-heart",
      resumo: "Segurança jurídica em transações de compra e venda, regularização de loteamentos, ações possessórias e due diligence patrimonial completa.",
      descricaoCompleta: "Atuação dedicada a garantir a solidez de negócios imobiliários. Conduzimos due diligence minuciosa para blindagem patrimonial de compradores e investidores. Atuamos em ações possessórias (reintegração, manutenção e interdito proibitório), usucapião, renovatórias de locação comercial, despejos e incorporações.",
      topicos: [
        "Due Diligence Imobiliária",
        "Contratos de Compra, Venda e Locação",
        "Ações Possessórias & Usucapião",
        "Ação Renovatória de Aluguel Comercial",
        "Regularização Fundiária de Imóveis"
      ]
    }
  ];

  // Handle URL hash changes to support external bookmarking or testing
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '#home') setCurrentPage('home');
      else if (hash === '#login') setCurrentPage('login');
      else if (hash === '#painel' && isLoggedIn) setCurrentPage('painel');
      else if (hash === '#painel' && !isLoggedIn) {
        setCurrentPage('login');
        window.location.hash = '#login';
      }
      else if (hash === '#servicos') setCurrentPage('servicos');
      else if (hash === '#contato') setCurrentPage('contato');
    };

    window.addEventListener('hashchange', handleHashChange);
    // Initial load
    if (window.location.hash) {
      handleHashChange();
    } else {
      window.location.hash = '#home';
    }

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [isLoggedIn]);

  // Sync hash with state
  const handlePageChange = (newPage: Page) => {
    setCurrentPage(newPage);
    window.location.hash = `#${newPage}`;
    // Scroll to top on page change
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    handlePageChange('home');
  };

  return (
    <div className="d-flex flex-column min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      
      {/* Dynamic Navigation Header */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={handlePageChange} 
        isLoggedIn={isLoggedIn} 
        onLogout={handleLogout}
      />

      {/* Auxiliary Redesign Indicator and testing tools bar */}
      <div className="bg-light border-bottom text-muted py-2" id="testing-auxiliary-bar">
        <div className="container d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
          <div className="small d-flex align-items-center gap-2">
            <span className="badge bg-navy-dark text-gold font-monospace">REDESIGN ATIVO</span>
            <span style={{ fontSize: '0.8rem' }}>Paleta: <strong>Navy Blue & Bronze Gold (#c1770a)</strong></span>
          </div>
          <div className="d-flex gap-2 align-items-center">
            <span className="small text-muted" style={{ fontSize: '0.75rem' }}>Navegar protótipo:</span>
            <div className="btn-group" role="group" aria-label="Navegacao rápida de teste">
              <button 
                onClick={() => handlePageChange('home')} 
                className={`btn btn-xs py-0 px-2 btn-outline-secondary ${currentPage === 'home' ? 'active bg-navy-dark text-white' : ''}`}
                style={{ fontSize: '0.75rem' }}
                id="quick-nav-home"
              >
                Início
              </button>
              <button 
                onClick={() => handlePageChange('servicos')} 
                className={`btn btn-xs py-0 px-2 btn-outline-secondary ${currentPage === 'servicos' ? 'active bg-navy-dark text-white' : ''}`}
                style={{ fontSize: '0.75rem' }}
                id="quick-nav-services"
              >
                Serviços
              </button>
              <button 
                onClick={() => handlePageChange('contato')} 
                className={`btn btn-xs py-0 px-2 btn-outline-secondary ${currentPage === 'contato' ? 'active bg-navy-dark text-white' : ''}`}
                style={{ fontSize: '0.75rem' }}
                id="quick-nav-contact"
              >
                Contato
              </button>
              <button 
                onClick={() => handlePageChange('login')} 
                className={`btn btn-xs py-0 px-2 btn-outline-secondary ${currentPage === 'login' ? 'active bg-navy-dark text-white' : ''}`}
                style={{ fontSize: '0.75rem' }}
                id="quick-nav-login"
              >
                Login
              </button>
              <button 
                onClick={() => {
                  if (!isLoggedIn) {
                    setIsLoggedIn(true);
                  }
                  handlePageChange('painel');
                }} 
                className={`btn btn-xs py-0 px-2 btn-outline-secondary ${currentPage === 'painel' ? 'active bg-navy-dark text-white' : ''}`}
                style={{ fontSize: '0.75rem' }}
                id="quick-nav-painel"
              >
                Painel
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Page Content Container */}
      <main className="flex-grow-1" id="main-content-area">
        {currentPage === 'home' && (
          <Home setCurrentPage={handlePageChange} practiceAreas={practiceAreas} />
        )}
        
        {currentPage === 'login' && (
          <Login setCurrentPage={handlePageChange} onLoginSuccess={handleLoginSuccess} />
        )}
        
        {currentPage === 'painel' && (
          <Painel 
            setCurrentPage={handlePageChange} 
            onLogout={handleLogout} 
            processes={processes}
            setProcesses={setProcesses}
          />
        )}
        
        {currentPage === 'servicos' && (
          <Servicos setCurrentPage={handlePageChange} practiceAreas={practiceAreas} />
        )}
        
        {currentPage === 'contato' && (
          <Contato setCurrentPage={handlePageChange} />
        )}
      </main>

      {/* Beautiful Law Firm Footer */}
      <Footer setCurrentPage={handlePageChange} />
    </div>
  );
}
