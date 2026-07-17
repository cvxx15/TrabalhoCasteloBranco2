import React from 'react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
}

export default function Navbar({ currentPage, setCurrentPage, isLoggedIn, onLogout }: NavbarProps) {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-navy-dark sticky-top shadow-sm py-3" id="main-navbar">
      <div className="container">
        {/* Brand/Logo Layout */}
        <a 
          className="navbar-brand d-flex flex-column align-items-start" 
          href="#home" 
          onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}
          id="navbar-logo-link"
        >
          <span className="navbar-brand-custom tracking-wide text-white m-0">
            <i className="bi bi-shield-shaded text-gold me-2"></i>
            CASTELO BRANCO
          </span>
          <span className="navbar-brand-sub text-gold">Sociedade Individual de Advocacia</span>
        </a>

        {/* Hamburger Mobile Trigger */}
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarContent" 
          aria-controls="navbarContent" 
          aria-expanded="false" 
          aria-label="Toggle navigation"
          id="navbar-toggler-btn"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Collapsible Menu Links */}
        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center">
            <li className="nav-item">
              <a 
                className={`nav-link px-3 py-2 ${currentPage === 'home' ? 'text-gold fw-semibold' : 'text-white-50'}`} 
                href="#home"
                onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}
                id="nav-home-link"
              >
                Início
              </a>
            </li>
            <li className="nav-item">
              <a 
                className={`nav-link px-3 py-2 ${currentPage === 'servicos' ? 'text-gold fw-semibold' : 'text-white-50'}`} 
                href="#servicos"
                onClick={(e) => { e.preventDefault(); setCurrentPage('servicos'); }}
                id="nav-services-link"
              >
                Áreas de Atuação
              </a>
            </li>
            <li className="nav-item">
              <a 
                className={`nav-link px-3 py-2 ${currentPage === 'contato' ? 'text-gold fw-semibold' : 'text-white-50'}`} 
                href="#contato"
                onClick={(e) => { e.preventDefault(); setCurrentPage('contato'); }}
                id="nav-contact-link"
              >
                Contato
              </a>
            </li>
            
            {/* Conditional Button based on Login state */}
            <li className="nav-item ms-lg-3 mt-3 mt-lg-0">
              {isLoggedIn ? (
                <div className="d-flex align-items-center gap-2">
                  <button 
                    onClick={() => setCurrentPage('painel')}
                    className={`btn ${currentPage === 'painel' ? 'btn-gold' : 'btn-outline-gold'} d-flex align-items-center gap-2 px-4 py-2`}
                    id="nav-painel-btn"
                  >
                    <i className="bi bi-speedometer2"></i> Painel do Cliente
                  </button>
                  <button 
                    onClick={onLogout}
                    className="btn btn-outline-danger btn-sm p-2 d-flex align-items-center"
                    title="Sair do Painel"
                    id="nav-logout-btn"
                  >
                    <i className="bi bi-box-arrow-right fs-5"></i>
                  </button>
                </div>
              ) : (
                <button 
                  onClick={() => setCurrentPage('login')}
                  className="btn btn-gold px-4 py-2 d-flex align-items-center gap-2"
                  id="nav-client-portal-btn"
                >
                  <i className="bi bi-person-lock"></i>
                  Área do Cliente
                </button>
              )}
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
