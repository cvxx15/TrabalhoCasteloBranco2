import React, { useState } from 'react';
import { Page } from '../types';

interface LoginProps {
  setCurrentPage: (page: Page) => void;
  onLoginSuccess: () => void;
}

export default function Login({ setCurrentPage, onLoginSuccess }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [validated, setValidated] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    const form = e.currentTarget as HTMLFormElement;
    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);
    setIsLoading(true);

    // Simulate database lookup with a slight delay for premium feedback
    setTimeout(() => {
      setIsLoading(false);
      // Let's accept any credentials but suggest 'cliente@exemplo.com' and '123'
      if (email.trim().toLowerCase() === 'cliente@exemplo.com' && password === '123') {
        onLoginSuccess();
        setCurrentPage('painel');
      } else if (email.trim().length > 0 && password.length > 0) {
        // Fallback or automatic access if they enter their own, but let's be strict or friendly:
        // We'll be friendly: let them log in with any email that ends with @exemplo.com or just matches.
        // Let's allow access for any email but warn if incorrect just to simulate validation.
        if (email.includes('@') && password.length >= 3) {
          onLoginSuccess();
          setCurrentPage('painel');
        } else {
          setError('Credenciais incorretas. Use o e-mail: cliente@exemplo.com e a senha: 123 para o teste.');
        }
      } else {
        setError('Por favor, preencha todos os campos obrigatórios.');
      }
    }, 1200);
  };

  return (
    <div className="container py-5" id="login-page-container">
      <div className="row justify-content-center align-items-center" style={{ minHeight: '65vh' }}>
        <div className="col-md-8 col-lg-5" id="login-form-col">
          
          {/* Logo Heading inside Login */}
          <div className="text-center mb-4" id="login-brand-header">
            <span className="h3 font-serif text-navy tracking-wide m-0">
              <i className="bi bi-shield-shaded text-gold me-2"></i>
              CASTELO BRANCO
            </span>
            <p className="text-gold small text-uppercase tracking-widest mt-1">Área Restrita do Cliente</p>
          </div>

          <div className="card shadow border-0 rounded-4 overflow-hidden" id="login-form-card">
            <div className="bg-navy-dark text-white p-4 text-center">
              <h4 className="m-0 font-serif text-white">Portal de Acesso</h4>
              <p className="text-white-50 small m-0 mt-1">Insira suas credenciais para acompanhar seus processos</p>
            </div>

            <div className="p-4 bg-white">
              {/* Informational Alert with Demo Credentials */}
              <div className="alert portal-alert d-flex align-items-start gap-3 mb-4 shadow-sm" role="alert" id="demo-credentials-alert">
                <i className="bi bi-info-circle-fill text-gold fs-4 mt-1"></i>
                <div>
                  <h6 className="alert-heading fw-bold text-navy mb-1">Acesso de Demonstração</h6>
                  <p className="small mb-0 text-navy">
                    Como parte do protótipo funcional do redesign, utilize as credenciais abaixo para testar as funcionalidades do Painel do Cliente:
                  </p>
                  <div className="mt-2 font-monospace small bg-white p-2 rounded border border-warning">
                    <strong>E-mail:</strong> cliente@exemplo.com<br />
                    <strong>Senha:</strong> 123
                  </div>
                </div>
              </div>

              {/* Login Error Indicator */}
              {error && (
                <div className="alert alert-danger d-flex align-items-center gap-2" role="alert" id="login-error-alert">
                  <i className="bi bi-exclamation-triangle-fill"></i>
                  <span className="small">{error}</span>
                </div>
              )}

              {/* Interactive Form */}
              <form 
                onSubmit={handleLoginSubmit} 
                noValidate 
                className={`needs-validation ${validated ? 'was-validated' : ''}`}
                id="client-login-form"
              >
                {/* Email floating input */}
                <div className="form-floating mb-3">
                  <input 
                    type="email" 
                    className="form-control" 
                    id="loginEmail" 
                    placeholder="nome@exemplo.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <label htmlFor="loginEmail"><i className="bi bi-envelope me-2 text-muted"></i>Endereço de E-mail</label>
                  <div className="invalid-feedback">
                    Por favor, insira um endereço de e-mail válido.
                  </div>
                </div>

                {/* Password floating input */}
                <div className="form-floating mb-4">
                  <input 
                    type="password" 
                    className="form-control" 
                    id="loginPassword" 
                    placeholder="Sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <label htmlFor="loginPassword"><i className="bi bi-lock me-2 text-muted"></i>Senha de Acesso</label>
                  <div className="invalid-feedback">
                    A senha é obrigatória para prosseguir.
                  </div>
                </div>

                {/* Remember Me and Recover Password Option */}
                <div className="d-flex justify-content-between align-items-center mb-4 small" id="login-meta-options">
                  <div className="form-check">
                    <input className="form-check-input" type="checkbox" id="rememberMe" />
                    <label className="form-check-label text-muted" htmlFor="rememberMe">
                      Lembrar de mim
                    </label>
                  </div>
                  <a href="#recuperar" className="text-gold text-decoration-none fw-semibold">
                    Esqueceu a senha?
                  </a>
                </div>

                {/* Submit Action Button */}
                <button 
                  type="submit" 
                  className="btn btn-gold w-100 py-3 text-uppercase font-serif d-flex align-items-center justify-content-center gap-2"
                  disabled={isLoading}
                  id="login-submit-btn"
                >
                  {isLoading ? (
                    <>
                      <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                      Autenticando...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-shield-lock"></i> Entrar com Segurança
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="p-3 bg-light text-center border-top border-light text-muted small" id="login-footer">
              <i className="bi bi-patch-check-fill text-gold me-1"></i> Conexão criptografada de alta segurança SSL
            </div>
          </div>

          <div className="text-center mt-4" id="login-back-to-home">
            <button 
              onClick={() => setCurrentPage('home')}
              className="btn btn-link text-decoration-none text-muted small hover:text-gold"
              id="back-to-home-btn"
            >
              <i className="bi bi-arrow-left me-1"></i> Voltar para a Página Inicial
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
