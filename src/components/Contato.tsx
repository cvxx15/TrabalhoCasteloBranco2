import React, { useState } from 'react';
import { Page, ContactMessage } from '../types';

interface ContatoProps {
  setCurrentPage: (page: Page) => void;
}

export default function Contato({ setCurrentPage }: ContatoProps) {
  const [formData, setFormData] = useState<ContactMessage>({
    nome: '',
    email: '',
    telefone: '',
    assunto: 'Direito Civil',
    mensagem: '',
    urgencia: 'Baixa'
  });
  const [validated, setValidated] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    
    if (!form.checkValidity()) {
      e.stopPropagation();
      setValidated(true);
      return;
    }

    setValidated(true);
    setIsLoading(true);

    // Simulate submission delay
    setTimeout(() => {
      setIsLoading(false);
      setSuccess(true);
      // Reset form
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        assunto: 'Direito Civil',
        mensagem: '',
        urgencia: 'Baixa'
      });
      setValidated(false);
    }, 1500);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    setFormData(prev => ({
      ...prev,
      // Map element id to state fields
      [id === 'contactNome' ? 'nome' :
       id === 'contactEmail' ? 'email' :
       id === 'contactTelefone' ? 'telefone' :
       id === 'contactAssunto' ? 'assunto' :
       id === 'contactUrgencia' ? 'urgencia' : 'mensagem']: value
    }));
  };

  return (
    <div id="contato-page-container">
      {/* Breadcrumb banner */}
      <section className="bg-breadcrumbs text-white text-center py-5" id="contact-header-banner">
        <div className="container">
          <span className="text-gold text-uppercase tracking-widest small fw-semibold">Canais de Atendimento</span>
          <h1 className="display-4 font-serif text-white mt-2 mb-3">Fale Conosco</h1>
          <p className="lead text-white-50 max-w-2xl mx-auto small">
            Estamos prontos para atendê-lo. Entre em contato por telefone, WhatsApp, e-mail ou preencha o formulário abaixo.
          </p>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-5 bg-white" id="contact-form-section">
        <div className="container">
          <div className="row g-5">
            
            {/* Form Column */}
            <div className="col-lg-7" id="contact-form-col">
              <div className="card border-0 shadow-sm rounded-4 p-4 p-md-5 bg-white">
                <h2 className="font-serif text-navy mb-2 fs-3">Enviar Mensagem Direta</h2>
                <p className="text-muted small mb-4">Preencha o formulário e nossa secretaria jurídica responderá em menos de 24 horas úteis.</p>
                
                {success && (
                  <div className="alert alert-success d-flex align-items-start gap-3 mb-4 shadow-sm" role="alert" id="contact-success-alert">
                    <i className="bi bi-check-circle-fill text-success fs-3 mt-1"></i>
                    <div>
                      <h5 className="alert-heading fw-bold text-navy mb-1">Formulário Enviado com Sucesso!</h5>
                      <p className="small mb-0 text-navy">
                        Sua mensagem foi transmitida à nossa assessoria jurídica. Um e-mail de confirmação foi encaminhado para você com o protocolo de atendimento eletrônico. Agradecemos o contato.
                      </p>
                    </div>
                  </div>
                )}

                <form 
                  onSubmit={handleSubmit} 
                  noValidate 
                  className={`needs-validation ${validated ? 'was-validated' : ''}`}
                  id="contact-form-element"
                >
                  <div className="row g-3">
                    {/* Name Floating label */}
                    <div className="col-md-6">
                      <div className="form-floating mb-3">
                        <input 
                          type="text" 
                          className="form-control" 
                          id="contactNome" 
                          placeholder="Seu nome"
                          value={formData.nome}
                          onChange={handleInputChange}
                          required
                        />
                        <label htmlFor="contactNome">Nome Completo</label>
                        <div className="invalid-feedback">
                          O nome completo é obrigatório.
                        </div>
                      </div>
                    </div>

                    {/* Email Floating label */}
                    <div className="col-md-6">
                      <div className="form-floating mb-3">
                        <input 
                          type="email" 
                          className="form-control" 
                          id="contactEmail" 
                          placeholder="nome@exemplo.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                        />
                        <label htmlFor="contactEmail">E-mail de Contato</label>
                        <div className="invalid-feedback">
                          Insira um endereço de e-mail válido.
                        </div>
                      </div>
                    </div>

                    {/* Phone Floating label */}
                    <div className="col-md-6">
                      <div className="form-floating mb-3">
                        <input 
                          type="text" 
                          className="form-control" 
                          id="contactTelefone" 
                          placeholder="(11) 99999-9999"
                          value={formData.telefone}
                          onChange={handleInputChange}
                          required
                        />
                        <label htmlFor="contactTelefone">Telefone / WhatsApp</label>
                        <div className="invalid-feedback">
                          Por favor, informe seu telefone com DDD.
                        </div>
                      </div>
                    </div>

                    {/* Subject Select Floating label */}
                    <div className="col-md-6">
                      <div className="form-floating mb-3">
                        <select 
                          className="form-select" 
                          id="contactAssunto"
                          value={formData.assunto}
                          onChange={handleInputChange}
                        >
                          <option value="Direito Civil">Direito Civil & Contratos</option>
                          <option value="Direito do Trabalho">Direito do Trabalho</option>
                          <option value="Direito Tributário">Direito Tributário</option>
                          <option value="Direito Administrativo">Direito Administrativo</option>
                          <option value="Direito Imobiliário">Direito Imobiliário</option>
                        </select>
                        <label htmlFor="contactAssunto">Assunto Principal</label>
                      </div>
                    </div>

                    {/* Urgency selection Floating label */}
                    <div className="col-12">
                      <div className="form-floating mb-3">
                        <select 
                          className="form-select" 
                          id="contactUrgencia"
                          value={formData.urgencia}
                          onChange={handleInputChange}
                        >
                          <option value="Baixa">Comum (Dúvida Geral / Consulta)</option>
                          <option value="Média">Urgência Moderada (Notificação Recebida)</option>
                          <option value="Alta">Urgente (Prazo Judicial ou Liminar de Saúde)</option>
                        </select>
                        <label htmlFor="contactUrgencia">Classificação de Urgência</label>
                      </div>
                    </div>

                    {/* Message Text area Floating label */}
                    <div className="col-12">
                      <div className="form-floating mb-4">
                        <textarea 
                          className="form-control" 
                          placeholder="Digite sua dúvida jurídica aqui" 
                          id="contactMensagem" 
                          style={{ height: '150px' }}
                          value={formData.mensagem}
                          onChange={handleInputChange}
                          required
                        />
                        <label htmlFor="contactMensagem">Sua Dúvida / Mensagem Detalhada</label>
                        <div className="invalid-feedback">
                          Descreva brevemente os fatos do seu caso.
                        </div>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <div className="col-12">
                      <button 
                        type="submit" 
                        className="btn btn-gold btn-lg w-100 py-3 text-uppercase font-serif d-flex align-items-center justify-content-center gap-2"
                        disabled={isLoading}
                        id="contact-submit-btn"
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                            Enviando sua Mensagem...
                          </>
                        ) : (
                          <>
                            <i className="bi bi-send-fill"></i> Transmitir Mensagem com Segurança
                          </>
                        )}
                      </button>
                    </div>

                  </div>
                </form>
              </div>
            </div>

            {/* Address & Office Card Column */}
            <div className="col-lg-5" id="contact-info-col">
              <div className="d-flex flex-column gap-4">
                
                {/* Contact Card 1: Main office info */}
                <div className="card border-0 shadow-sm rounded-4 p-4 bg-navy-dark text-white" id="contact-info-card-office">
                  <h3 className="h4 font-serif text-gold mb-3"><i className="bi bi-building me-2"></i>Sede Principal</h3>
                  <p className="text-white-50 small lh-lg">
                    Nosso escritório está localizado no coração financeiro de São Paulo, na Avenida Paulista, facilitando o acesso presencial de nossos clientes.
                  </p>
                  <hr className="border-secondary mb-3" />
                  <ul className="list-unstyled d-flex flex-column gap-3 small text-white-50">
                    <li className="d-flex align-items-start gap-2">
                      <i className="bi bi-geo-alt text-gold mt-1 fs-5"></i>
                      <span>Av. Paulista, 1000 - Bela Vista, São Paulo - SP, CEP 01310-100</span>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <i className="bi bi-telephone text-gold fs-5"></i>
                      <span>(11) 3245-6789</span>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <i className="bi bi-whatsapp text-gold fs-5"></i>
                      <span>(11) 98765-4321</span>
                    </li>
                    <li className="d-flex align-items-center gap-2">
                      <i className="bi bi-envelope text-gold fs-5"></i>
                      <span>contato@castelobrancoadv.com.br</span>
                    </li>
                  </ul>
                </div>

                {/* Contact Card 2: Hours */}
                <div className="card border-0 shadow-sm rounded-4 p-4 bg-light border-start border-4 border-gold" id="contact-info-card-hours">
                  <h4 className="h5 font-serif text-navy mb-2"><i className="bi bi-clock text-gold me-2"></i>Horários de Atendimento</h4>
                  <p className="text-muted small m-0 lh-relaxed">
                    <strong>Expediente de Secretaria:</strong> Segunda a Sexta-feira, das 09:00 às 18:00.<br />
                    <strong>Atendimento com Advogados:</strong> Necessário agendamento prévio eletrônico ou por telefone.
                  </p>
                </div>

                {/* Simulated Map Container with elegant design */}
                <div className="card border-0 shadow-sm rounded-4 overflow-hidden border border-light" id="simulated-map-card">
                  <div className="bg-light p-3 border-bottom d-flex align-items-center justify-content-between">
                    <span className="text-navy fw-semibold small"><i className="bi bi-map text-gold me-2"></i>Localização Integrada</span>
                    <span className="badge bg-navy-dark text-gold text-uppercase" style={{ fontSize: '0.6rem' }}>Google Maps</span>
                  </div>
                  <div 
                    className="position-relative text-center d-flex flex-column align-items-center justify-content-center p-4 bg-light" 
                    style={{ 
                      minHeight: '220px',
                      background: 'radial-gradient(circle, #ffffff 10%, #eaeaea 90%)',
                    }}
                    id="map-canvas-replacement"
                  >
                    {/* Simulated map graphic details */}
                    <div className="text-navy mb-2">
                      <i className="bi bi-geo-alt-fill text-danger display-4"></i>
                    </div>
                    <h5 className="h6 font-serif text-navy mb-1 m-0">Av. Paulista, 1000</h5>
                    <p className="text-muted small m-0 px-3">Edifício Business Center - 15º Andar, Conjunto 152</p>
                    <a 
                      href="https://maps.google.com" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="btn btn-outline-gold btn-sm mt-3 text-uppercase"
                      style={{ fontSize: '0.75rem' }}
                      id="view-on-google-maps-btn"
                    >
                      Abrir no Google Maps <i className="bi bi-box-arrow-up-right ms-1"></i>
                    </a>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
