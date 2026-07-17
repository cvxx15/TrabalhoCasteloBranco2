import React from 'react';
import { Page } from '../types';

interface FooterProps {
  setCurrentPage: (page: Page) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-5 pb-3 border-top border-dark" id="main-footer">
      <div className="container">
        <div className="row g-4 mb-5">
          {/* Column 1: Brand details */}
          <div className="col-lg-4 col-md-6" id="footer-about-col">
            <div className="d-flex flex-column align-items-start mb-3">
              <span className="h4 font-serif text-white m-0 tracking-wide">
                <i className="bi bi-shield-shaded text-gold me-2"></i>
                CASTELO BRANCO
              </span>
              <span className="small text-gold tracking-widest mt-1">Sociedade Individual de Advocacia</span>
            </div>
            <p className="text-white-50 small pe-lg-4 lh-lg">
              Oferecemos serviços jurídicos de excelência com ética, combatividade e excelência técnica. Nosso redesign simboliza nosso compromisso constante com a modernização e o melhor atendimento aos nossos clientes.
            </p>
            <div className="d-flex gap-3 mt-4" id="footer-social-icons">
              <a href="#" className="text-white-50 hover:text-gold fs-5" aria-label="LinkedIn"><i className="bi bi-linkedin"></i></a>
              <a href="#" className="text-white-50 hover:text-gold fs-5" aria-label="Facebook"><i className="bi bi-facebook"></i></a>
              <a href="#" className="text-white-50 hover:text-gold fs-5" aria-label="Instagram"><i className="bi bi-instagram"></i></a>
              <a href="#" className="text-white-50 hover:text-gold fs-5" aria-label="WhatsApp"><i className="bi bi-whatsapp"></i></a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-lg-2 col-md-6" id="footer-links-col">
            <h5 className="h6 text-uppercase tracking-wider text-white mb-4 border-bottom border-secondary pb-2" style={{ maxWidth: '120px' }}>
              Navegação
            </h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li>
                <a href="#home" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }} className="text-white-50 hover:text-gold d-flex align-items-center gap-2">
                  <i className="bi bi-chevron-right text-gold" style={{ fontSize: '0.7rem' }}></i> Página Inicial
                </a>
              </li>
              <li>
                <a href="#servicos" onClick={(e) => { e.preventDefault(); setCurrentPage('servicos'); }} className="text-white-50 hover:text-gold d-flex align-items-center gap-2">
                  <i className="bi bi-chevron-right text-gold" style={{ fontSize: '0.7rem' }}></i> Áreas de Atuação
                </a>
              </li>
              <li>
                <a href="#contato" onClick={(e) => { e.preventDefault(); setCurrentPage('contato'); }} className="text-white-50 hover:text-gold d-flex align-items-center gap-2">
                  <i className="bi bi-chevron-right text-gold" style={{ fontSize: '0.7rem' }}></i> Contato
                </a>
              </li>
              <li>
                <a href="#login" onClick={(e) => { e.preventDefault(); setCurrentPage('login'); }} className="text-white-50 hover:text-gold d-flex align-items-center gap-2">
                  <i className="bi bi-chevron-right text-gold" style={{ fontSize: '0.7rem' }}></i> Área do Cliente
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Practices Shortcut */}
          <div className="col-lg-3 col-md-6" id="footer-practices-col">
            <h5 className="h6 text-uppercase tracking-wider text-white mb-4 border-bottom border-secondary pb-2" style={{ maxWidth: '180px' }}>
              Ramos de Atuação
            </h5>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-white-50">
              <li><i className="bi bi-dot text-gold"></i> Direito Civil & Contratos</li>
              <li><i className="bi bi-dot text-gold"></i> Direito do Trabalho (Trabalhista)</li>
              <li><i className="bi bi-dot text-gold"></i> Direito Tributário</li>
              <li><i className="bi bi-dot text-gold"></i> Direito Administrativo</li>
              <li><i className="bi bi-dot text-gold"></i> Direito Imobiliário</li>
            </ul>
          </div>

          {/* Column 4: Contact Details */}
          <div className="col-lg-3 col-md-6" id="footer-contact-col">
            <h5 className="h6 text-uppercase tracking-wider text-white mb-4 border-bottom border-secondary pb-2" style={{ maxWidth: '120px' }}>
              Contato
            </h5>
            <ul className="list-unstyled d-flex flex-column gap-3 small text-white-50">
              <li className="d-flex align-items-start gap-2">
                <i className="bi bi-geo-alt text-gold mt-1"></i>
                <span>Av. Paulista, 1000 - Bela Vista<br />São Paulo - SP, CEP 01310-100</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-telephone text-gold"></i>
                <span>(11) 3245-6789</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-envelope text-gold"></i>
                <span>contato@castelobrancoadv.com.br</span>
              </li>
              <li className="d-flex align-items-center gap-2">
                <i className="bi bi-clock text-gold"></i>
                <span>Seg - Sex: 09h às 18h</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer bottom */}
        <div className="border-top border-secondary pt-3 mt-4 text-center text-white-50 small d-flex flex-column flex-md-row justify-content-between align-items-center gap-2" id="footer-copyright-row">
          <p className="m-0">&copy; {currentYear} Castelo Branco Sociedade Individual de Advocacia. Todos os direitos reservados.</p>
          <div className="d-flex gap-3">
            <a href="#" className="text-white-50 hover:text-gold text-decoration-none">Políticas de Privacidade</a>
            <span>|</span>
            <a href="#" className="text-white-50 hover:text-gold text-decoration-none">Termos de Uso</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
